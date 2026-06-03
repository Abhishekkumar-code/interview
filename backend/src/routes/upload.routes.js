const express = require("express");
const uploadrouter = express.Router();

const upload = require("../middleware/multer");
const identifyuser = require("../middleware/auth.middleware");

const uploadFile= require("../controller/upload.controller");

uploadrouter.post("/upload",identifyuser,upload.single("file"),uploadFile
);

module.exports = uploadrouter;
