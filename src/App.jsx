import pnLogo from "./assets/pn-logo.png";
import {Header} from "./components/Header";
import {Scores} from "./components/Scores";
import {HTML_RESULTS, JAVA_RESULTS, ENGLISH_RESULTS, PYTHON_RESULTS} from "./data.js"
function App() {
  return (
    <>
      {/* <header id="header">
        <img src={pnLogo} alt="PN Logo" />
        <h1>Students results for (fake batch name))</h1>
      </header> */}
      <Header pnLogo={pnLogo} bacthName="PNC Batch 2026" />

      <main className="scores-container">
        {/* <div className="scores">
          <h1>Fake Course</h1>

          <table>
            <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>First name 1 </td>
                <td>Last name 1 </td>
                <td>55</td>
              </tr>
              <tr>
                <td>First name 2 </td>
                <td>Last name 2 </td>
                <td>45</td>
              </tr>
            </tbody>
          </table>
        </div> */}

        <Scores courseName="Java" students={JAVA_RESULTS}/>
        <Scores courseName="Python" students={PYTHON_RESULTS}/>
        <Scores courseName="HTML" students={HTML_RESULTS}/>
        <Scores courseName="English" students={ENGLISH_RESULTS}/>
      </main>
    </>
  );
}

export default App;
