const express = require('express')
const { createStudent, getAllStudents, getAstudent, getStudentByName, clearDataBase, deleteAstudent, updateStudent } = require('../controller/studentController')

//Instantiate router
const router = express.Router();

router.post('/student', createStudent)

router.get('/student', getAllStudents)

router.get('/student/:id', getAstudent)

router.get('/student-name', getStudentByName)

router.delete('/delete', clearDataBase)

router.delete('/delete/:id', deleteAstudent)

router.patch('/update-student/:id', updateStudent)

module.exports = router