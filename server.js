const express = require("express"); //import express module
const professionals = require("./data/professionals.js");

const app = express();

app.use(express.json()); //middleware works between request and response, it parses incoming JSON requests and puts the parsed data in req.body

app.get("/api/professionals", (req, res) => {
  return res.status(200).json(professionals);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server live on port ${PORT}`);
});

app.get("/api/professionals/:id", (req, res) => {
  const id = req.params.id; //params le id nikaleko
  const idInNumber = parseInt(id); //string lai number ma convert gareko

  //.find le internally loop laidinxa
  const Foundprofessional = professionals.find(
    (professionals) => professionals.id === idInNumber,
  );

  //if Foundprofessional is undefined, return 404
  if (Foundprofessional === undefined) {
    return res.status(404).json({ message: "Professional not found" });
  }

  return res.status(200).json(Foundprofessional);
  //status 200 vaneko server le request successfully process gareko vaneko ho
});

app.post("/api/professionals", (req, res) => {
  const requestBataAakoName = req.body.name;
  const requestBataAakoCategory = req.body.category;

  if (!requestBataAakoName || !requestBataAakoCategory) {
    return res.status(400).json({ message: "Name and category are required" });
  }

  const newProfessional = {
    id: professionals.length + 1,
    name: requestBataAakoName,
    category: requestBataAakoCategory,
  };
  professionals.push(newProfessional);
  return res.status(201).json(newProfessional);
});

app.delete("/api/professionals/:id", (req, res) => {
  const id = req.params.id; //params le id nikaleko
  const idInNumber = parseInt(id); //string lai number ma convert gareko

  //.find le internally loop laidinxa
  const Foundprofessional = professionals.findIndex((p) => p.id === idInNumber);

  //if Foundprofessional is undefined, return 404
  if (Foundprofessional === -1) {
    return res.status(404).json({ message: "Professional not found" });
  }

  professionals.splice(Foundprofessional, 1);
  return res.status(200).json({ message: "Professional deleted successfully" });
  //status 200 vaneko server le request successfully process gareko vaneko ho
});

app.put("/api/professionals/:id", (req, res) => {
  const id = req.params.id;
  const requestedName = req.body.name;
  const requestedCategory = req.body.category;

  const idIntNum = parseInt(id);
  const foundProfessional = professionals.find(
    (professional) => professional.id === idIntNum,
  );

  if (!foundProfessional) {
    return res.status(404).json({ message: "Professional not found " });
  }

  foundProfessional.name = requestedName;
  foundProfessional.category = requestedCategory;

  return res.status(200).json(foundProfessional);
});
