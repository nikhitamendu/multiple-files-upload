const multer = require("multer")
const express = require("express")
const User = require("../models/User.js")
const mongoose = require("mongoose")

const router = express.Router()

//creating upload variable for multer storage
const upload = multer({ storage: multer.memoryStorage() })

function uploadToGridFS(bucket, file) {
    //create a promise becoz the data need to work by sending into mongodb atlas in browser and return it
    return new Promise((resolve, reject) => {
        if (!file)
            return resolve(null)
        //open the stream line for uploading the files
        const uploadStream = bucket.openUploadStream(file.originalname, {
            contentType: file.mimetype
        })
        //100% completed then end the uploading part
        uploadStream.end(file.buffer)
        //once successfully uploaded then start splitting based on file size into chunks
        uploadStream.on("finish", () => resolve(uploadStream.id))
        //got any error while making the chunks then throw the error
        uploadStream.on("error", reject)
    })
}
router.post("/register", upload.fields([
    { name: "profilePic", maxCount: 1 },
    { name: "resume", maxCount: 1 }
]),
    async(req, res) => {
        try {
            const bucket = req.app.locals.bucket
            const { name, email, password } = req.body

            const uder = new User.findOne({ email })
            if (user) {
                return res.status(400).json({ message: "User already exists" })
            }

            const profilePicId = await uploadToGridFS(
                bucket, req.files?.profilePicId?.[0]
            )
            const resumeId = await uploadToGridFS(
                bucket,
                req.files?.resume?.[0]
            )
            const newUser = await User.create({
                name, email, password, profilePicId, resumeId
            })
            res.status(200).json({ message: "User created successfully" })
        }
        catch (err) {
            res.status(500).json({ message: "internal server error while registering" })
        }
    }

    )
module.exports = router