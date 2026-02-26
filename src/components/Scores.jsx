export function Scores({courseName, students}){
  const getColor = (score) => {
    return score<50 ?{ color:'orange'}:{};
  };
  // use reduce function to calculate the total score of all students
  //find the number of the student by using .length
  function average(students){
    const total = students.reduce((total,student) => total + student.score, 0);
    let average= (total/students.length).toFixed(2); //round to 2nd decimal point
    return average;
  }
  function minScore(students){
    //array of the scores of all students
    let scores = students.map(student => student.score);
    //find min among the scores
    return Math.min(...scores);
  }
  function maxScore(students){
    //array of the scores of all students
    let scores = students.map(student => student.score);
    //return max among the scores
    return Math.max(...scores);
  }

  return (
    <div className="scores">
          <h1>{courseName}</h1>
        
          <table>
            <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {/* <tr>
                <td>First name 1 </td>
                <td>Last name 1 </td>
                <td>55</td>
              </tr>
              <tr>
                <td>First name 2 </td>
                <td>Last name 2 </td>
                <td>45</td>
              </tr> */}
              {students.map((student, index)=>(
                <tr key={index}>
                  <td>{student.firstName}</td>
                  <td>{student.lastName}</td>
                  <td style={getColor(student.score)}>{student.score}</td> 
                </tr>
                )
          )}
            </tbody>
          </table>
          <div className="statistic">
            <p>Ave: {average(students)}</p>
            <p>Min: {minScore(students)}</p>
            <p>Max: {maxScore(students)}</p>
          </div>
        </div>
  );
}