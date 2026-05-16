function analyzeLogs(){

    const log = document
       .getElementById("input")
       .value;

    const output = document
       .getElementById("output")
    output.style.display = "none";

    const loading = document
       .querySelector(".typing");

    loading.innerHTML = "⚡ Initializing Debug Engine...";

    setTimeout(() => {

        let result = "";

        if(log.includes("undefined method")){

            result = `
             <h2 class="result-title">
                Ruby Nil Error Detected
            </h2>

            <div class="result-box">
            <p>
             You are trying to call a method on a 
             <span class="highlight">nil object</span>.
            </p>

            <br>

            <p>
                Possible Cause:
                Object may not exist or database query returned nil.
            </p>

            <p>
                Suggested Fix:
                Check if object exists before calling methods.
            </p>

            <div class="severity high">
            HIGH SEVERITY 
            </div>

            <br>

            <button class="copy-btn"
            onclick="copyFix('Use safe navigation operator &.')">
            Copy Fix
            </button>
          </div>
        `;
        }

        //404
        else if (log.includes("404")){

            result=`
            <h2 class="result-title">
            404 Resource Error 
            </h2>

            <div class="result-box">

            <p>
                 Requested resource could not be found
            </p>

            <br>

            <p>
              Suggested Fix:
              Verify route paths and API endpoints.
            </p>

            <div class="severity medium">
             MEDIUM SEVERITY
            </div>

            </div>

            `;
        }

        //npm
            else if (log.includes("npm ERR")) {

                result = `
                <h2 class="result-title">
                   NPM Dependency Error 
                </h2>

                <div class="result-box">

                <p>
                Package Installation failed due to dependency conflicts.
                </p>

                <br>

                <p>
                Suggested Fix:
                Run:
                </p>

                <br>

                <code>
                npm install --force
                </code>

                <div class="severity medium">
                  MEDIUM SEVERITY 
                </div>

                </div>
                `;
            }

            //connection refused
            else if (log.includes("ECONNREFUSED")){

                result= `
                  <h2 class="result-title">
                     Connection Refused
                  </h2>

                  <div class="result-box">

                  <p>
                      Server connection failed.
                  </p>

                  <br>

                  <p>
                    Suggested Fix:
                    Ensure backend server is running.
                  </p>

                  <div class="severity high">
                     HIGH SEVERITY
                  </div>

                  </div>
                `;
            }

            //RSpec
            else if (log.includes("RSpec")){

                result = `
                <h2 class="result-title">
                   RSpec Test Failure
                </h2>

                <div class="result-box">

                <p>
                   One or more test expectations failed.
                </p>

                <br>

                <p>
                Suggested Fix:
                Check expected vs actual values in specs.
                </p>

                <div class="severity low">
                  LOW SEVERITY
                </div>

                </div>
                `
            }

            //Unknown
            else{

                result = `
                <h2 class="result-title">
                   Unknown Error
                </h2>

                <div class="result-box">

                <p>
                   No predefined debugging pattern found.
                </p>

                <br>

                <p>
                  Try checking logs manually.
                </p>

                </div>
                `;
            }

            output.style.display = "block";
            output.innerHTML = result;

            loading.innerHTML = "";
        }, 1800);
    }
    function copyFix(text){

        navigator.clipboard.writeText(text);

        alert("Fix copied!");
}