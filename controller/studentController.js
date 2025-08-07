const db = require('../database/studentDB.json');
const uuid = require('uuid').v4
const fs = require('fs');


//Creating a student
const createStudent = (req, res) => {
  const { name, age, role, gender, isMarried } = req.body;

  const student = {
    name,
    age,
    role,
    gender,
    isMarried,
    id: uuid()
  }

  db.push(student)
  updateDB(db)

  res.status(201).json({
    message: 'Student created successfully',
    data: student
  });
}

//Getting all students
const getAllStudents = (req, res) => {
  if (db.length == 0) {
    res.status(200).json({
      message: "Database is empty"
    })
  } else {
    res.status(200).json({

      message: "All students found",
      data: db
    })
  }
};


//Getting a single student
const getAstudent = (req, res) => {
  const id = req.params.id;
  const student = db.find((student) => student.id == id)
  if (student) {
    res.status(200).json({
      message: 'Student found',
      data: student
    })
  } else {
    res.status(404).json({
      message: `Student with ID: ${id} does not exist`
    })
  }
}
//Getting a student by name
const getStudentByName = (req, res) => {
  const name = req.body.name;
  const student = db.find((student) => student.name == name)
  if (student) {
    res.status(200).json({
      message: 'Student found',
      data: student
    })
  } else {
    res.status(404).json({
      message: `Student with the name: ${name} does not exist`
    })
  }
}




//Updating a student
const updateStudent = (req, res) => {
  const id = req.params.id;
  const { name, age, role, gender, isMarried} = req.body;
  const studentIndex = db.findIndex((student) => student.id == id)

  if (studentIndex === -1) {
    res.status(404).json({
      message: `Student with ID: ${id} does not exist`
    })
  } else {
    const student = db[studentIndex]

    const updatedStudent = {
      name: name ?? student.name,
      age: age ?? student.age,
      role: role ?? student.role,
      gender: gender ?? student.gender,
      isMarried: isMarried ?? student.isMarried
    }

    const result = { ...db[studentIndex], ...updatedStudent}
    db[studentIndex] = result

    updateDB(db)

    res.status(200).json({
      message: 'Student updated successfully',
      data: result
    })
  }
}


//Clearing db
const clearDataBase = (req, res) => {
  db.splice(0);

  updateDB(db)

  if (db.length < 1) {
    res.status(200).json({
      message: 'This database is empty'
    })
  } else {
    res.status(200).json({
      message: 'Database cleared'
    })
  }
}


//Deleting a student
const deleteAstudent = (req, res) => {
  const id = req.params.id;
  const studentIndex = db.findIndex((student) => student.id == id)
  const student = db.find((student) => student.id == id)

  if (!student) {
    res.status(404).json({
      message: 'Student not found'
    })
  } else {
    db.splice(studentIndex, 1)
    updateDB(db)
    console.log(student);

    res.status(200).json({
      message: 'Student successfully deleted',
      data: student
    })
  }
}


function updateDB(data) {
  fs.writeFile('./database/studentDB.json', JSON.stringify(data, null, 2), 'utf-8', (error, data) => {
    if (error) {
      // console.log('Error writing to file');

    } else {
      // console.log('File written successfully')
    }
  })
}



module.exports = {
  createStudent,
  getAllStudents,
  getAstudent,
  getStudentByName,
  clearDataBase,
  updateStudent,
  deleteAstudent
}