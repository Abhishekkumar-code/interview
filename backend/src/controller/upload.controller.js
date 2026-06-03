const fs = require("fs");
const csv = require("csv-parser");
const XLSX = require("xlsx");

const Agent = require("../model/agent");
const Task = require("../model/taskmodel");

async function uploadFile(req,res){
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "File is required",
      });
    }

    let records = [];

    const extension = req.file.originalname
      .split(".")
      .pop()
      .toLowerCase();

    // csv
    if (extension === "csv") {
      await new Promise((resolve, reject) => {
        fs.createReadStream(req.file.path)
          .pipe(csv())
          .on("data", (data) => records.push(data))
          .on("end", resolve)
          .on("error", reject);
      });
    }

    // xlx/xlsx
    else if (extension === "xls" || extension === "xlsx") {
      const workbook = XLSX.readFile(req.file.path);

      const sheetName = workbook.SheetNames[0];

      records = XLSX.utils.sheet_to_json(
        workbook.Sheets[sheetName]
      );
    }

    const agents = await Agent.find();

    if (agents.length === 0) {
      return res.status(400).json({
        message: "No agents available",
      });
    }

    let currentAgent = 0;

    for (const row of records) {
      await Task.create({
        firstName: row.FirstName,
        phone: row.Phone,
        notes: row.Notes,
        assignedAgent: agents[currentAgent]._id,
      });

      currentAgent++;

      if (currentAgent === agents.length) {
        currentAgent = 0;
      }
    }

    return res.status(200).json({
      message: "File uploaded successfully",
      totalRecords: records.length,
      totalAgents: agents.length,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = uploadFile