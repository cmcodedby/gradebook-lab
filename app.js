console.log("This is my JS file")


const students = [
    {
    name: "Cartier Medina",
    grades: [100, 50, 70],
    id: 981273987,
    },
    {
     name: "John Veralli",
     grades: [14, 29,50],
     id: 981273987,   
    },
    {
    name: "Jason Luoung",
    grades: [17, 50, 100] ,
    id: 981273987
    }
]
const studentAverage = () => {
    for ( let i = 0; i < students.length; i++) {
        let temp = 0
   
        students[i].grades.forEach(function(num) {
            temp += num
        })
        
        let average = temp / students[i].grades.length
        
        students[i].averageGrades = average
     }
     
}
studentAverage()
console.log(students)