function gradingStudents(grades) {
    grades = grades.map((grade) => {
        if (grade < 38) return grade;
        
        let gradeUp = 0;
        for (let round = grade; round <= 100; round++) {
            if (round % 5 == 0) {
                console.log("round: ", round);
                console.log("gradeUp: ", gradeUp);
                if (gradeUp < 3 && grade >= 38) return round;
                else return grade;
            }
            gradeUp += 1;
        }        
    });
    
    console.log(grades);
}

gradingStudents([73, 67, 38, 33]); // [75, 67, 40, 33]