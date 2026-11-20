Microsoft Windows [Version 10.0.26300.9974]
(c) Microsoft Corporation. All rights reserved.

C:\Users\EKLAVYA>mongosh
Current Mongosh Log ID: 6b001fa6dee107f01f15071d
Connecting to:          mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.14.1
Using MongoDB:          9.0.4
Using Mongosh:          2.14.1
mongosh 2.14.2 is available for download: https://www.mongodb.com/try/download/shell

For mongosh info see: https://www.mongodb.com/docs/mongodb-shell/

------
   The server generated these startup warnings when booting
   2026-11-20T15:52:56.957+05:30: Access control is not enabled for the database. Read and write access to data and configuration is unrestricted
------

test> show dbs
admin     40.00 KiB
config    36.00 KiB
local     88.00 KiB
students  96.00 KiB
test> use studentsDB
switched to db studentsDB
studentsDB> db.dropDatabase()
{ ok: 1, dropped: 'studentsDB' }
studentsDB> show dbs
admin     40.00 KiB
config    36.00 KiB
local     88.00 KiB
students  96.00 KiB
studentsDB> db.students.find()

studentsDB> db.students
studentsDB.students
studentsDB> db.students.find()

studentsDB> db.students.insertMany([  { rollNo: 2, name: "Diya", age: 21, branch: "IT", marks: 91 },  { rollNo: 3, name: "Kabir", age: 19, branch: "CSE", marks: 74 },  { rollNo: 4, name: "Meera", age: 22, branch: "ECE", marks: 88 } ])
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6b0021c7dee107f01f15071e'),
    '1': ObjectId('6b0021c7dee107f01f15071f'),
    '2': ObjectId('6b0021c7dee107f01f150720')
  }
}
studentsDB> db.students.find()
[
  {
    _id: ObjectId('6b0021c7dee107f01f15071e'),
    rollNo: 2,
    name: 'Diya',
    age: 21,
    branch: 'IT',
    marks: 91
  },
  {
    _id: ObjectId('6b0021c7dee107f01f15071f'),
    rollNo: 3,
    name: 'Kabir',
    age: 19,
    branch: 'CSE',
    marks: 74
  },
  {
    _id: ObjectId('6b0021c7dee107f01f150720'),
    rollNo: 4,
    name: 'Meera',
    age: 22,
    branch: 'ECE',
    marks: 88
  }
]
studentsDB> db.students.insertOne({rollNo:01,name:)
Uncaught:
SyntaxError: Unexpected token (1:38)

> 1 | db.students.insertOne({rollNo:01,name:)
    |                                       ^
  2 |

studentsDB>

studentsDB> db.students.insertOne({rollNo:01,name:'Eklavya',age:18,branch:'CSE',marks:99})
{
  acknowledged: true,
  insertedId: ObjectId('6b002256dee107f01f150721')
}
studentsDB> students.finds()
ReferenceError: students is not defined
studentsDB> db.students.find()
[
  {
    _id: ObjectId('6b0021c7dee107f01f15071e'),
    rollNo: 2,
    name: 'Diya',
    age: 21,
    branch: 'IT',
    marks: 91
  },
  {
    _id: ObjectId('6b0021c7dee107f01f15071f'),
    rollNo: 3,
    name: 'Kabir',
    age: 19,
    branch: 'CSE',
    marks: 74
  },
  {
    _id: ObjectId('6b0021c7dee107f01f150720'),
    rollNo: 4,
    name: 'Meera',
    age: 22,
    branch: 'ECE',
    marks: 88
  },
  {
    _id: ObjectId('6b002256dee107f01f150721'),
    rollNo: 1,
    name: 'Eklavya',
    age: 18,
    branch: 'CSE',
    marks: 99
  }
]
studentsDB> db.students.find({age:{$gt:20}})
[
  {
    _id: ObjectId('6b0021c7dee107f01f15071e'),
    rollNo: 2,
    name: 'Diya',
    age: 21,
    branch: 'IT',
    marks: 91
  },
  {
    _id: ObjectId('6b0021c7dee107f01f150720'),
    rollNo: 4,
    name: 'Meera',
    age: 22,
    branch: 'ECE',
    marks: 88
  }
]
studentsDB>