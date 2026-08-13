import "../style/Home.scss"

const Home = () => {
    return (
        <main className="home">
          <div className="interview-input-group">
              <div className="left">
                <div className="input-group">
                    <label htmlFor="jobDescription">Job Description</label>
                    <textarea name="jobDescription" id="jobDescription" placeholder="Enter job description here..."></textarea>
                </div>
            </div>
            <div className="right">
                <div className="input-group">
                    <label htmlFor="resume">Upload Resume</label>
                    <input type="file" name="resume" id="resume" accept=".pdf"/>
                </div>
                <div className="input-group">
                    <label htmlFor="selfDescription">Self Description</label>
                    <textarea name="selfDescription" id="selfDescription" placeholder="Describe yourself in detail"></textarea>
                </div>
                <button className="generate-btn">Generate Interview Report</button>
            </div>
          </div>
        </main>
    )
}

export default Home;