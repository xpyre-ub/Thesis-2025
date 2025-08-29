// function analyzeRedditPosts() {
//     // Select all posts on the page using the custom element 'shreddit-post'
//     console.log("Anneong");
    
//     let posts = document.querySelectorAll("shreddit-post");
    
//     posts.forEach(post => {
//         // Extract title from h1 with aria-label starting with "Post Title"
//             let titleElement = post.querySelector("h1[aria-label^='Post Title']");
//             let title = titleElement ? titleElement.innerText.trim() : "";
        
//         // Try extracting post content using the id selector
//         let contentElement = post.querySelector("div[id$='-post-rtjson-content']");
        
//         // If that fails, try a fallback: select any descendant with class "md"
//         if (!contentElement) {
//             contentElement = post.querySelector("div.md");
//         }
        
//         let content = contentElement ? contentElement.innerText.trim() : "";
        
//         // Combine title and content
//         let fullText = title + " " + content;
//         console.log("Full post text:", fullText);
    
//         // Send the combined text to the background script for analysis
//         chrome.runtime.sendMessage(
//             { action: "analyzeText", text: fullText },
//             response => {
//                 console.log("Received response:", response);
//                 if (response && response.result === 1) { // Self-harm detected
//                     console.log("Self-harm detected in post:", fullText);
//                     post.style.backgroundColor = "rgba(255, 0, 0, 0.3)";
//                     post.style.border = "2px solid red";
//                 } else {
//                     console.log("No self-harm detected in post:", fullText);
//                 }
//             }
//         );
//     });
// }

// // Run function when page loads
// window.addEventListener("load", analyzeRedditPosts);

// // Run function when scrolling (for dynamically loaded content)
// window.addEventListener("scroll", () => {
//     setTimeout(analyzeRedditPosts, 5000);
// });






// function analyzeRedditPosts() {
//     console.log("🔎 Scanning Reddit posts...");

//     let posts = document.querySelectorAll("shreddit-post");

//     posts.forEach(post => {
//         // Extract title
//         let titleElement = post.querySelector("h1[aria-label^='Post Title']");
//         let title = titleElement ? titleElement.innerText.trim() : "(No Title)";

//         // Extract post content
//         let contentElement = post.querySelector("div[id$='-post-rtjson-content']") || post.querySelector("div.md");
//         let content = contentElement ? contentElement.innerText.trim() : "(No Content)";

//         // Check if valid data is found
//         if (!title && !content) {
//             console.warn("⚠️ Skipped empty post.");
//             return;
//         }

//         // Log the captured post
//         let postText = `${title}\n${content}`;
//         console.log("📝 Extracted Post:\n", postText);

//         // Send text to the background script for prediction
//         chrome.runtime.sendMessage(
//             { action: "analyzeText", text: postText },
//             response => {
//                 if (response) {
//                     console.log("🔍 Prediction from Flask API:", response.result);

//                     // Highlight self-harm posts in RED, safe posts in GREEN
//                     if (response.result === "Self-harm") {
//                         console.log("🚨 Self-harm detected:", postText);
//                         post.style.backgroundColor = "rgba(255, 0, 0, 0.3)"; // Light red
//                         post.style.border = "3px solid red";
//                     } else {
//                         console.log("✅ No self-harm detected:", postText);
//                         post.style.backgroundColor = "rgba(0, 255, 0, 0.3)"; // Light green
//                         post.style.border = "3px solid green";
//                     }
//                 } else {
//                     console.error("❌ No response from background script.");
//                 }
//             }
//         );
//     });
// }

// // Run function when page loads
// window.addEventListener("load", analyzeRedditPosts);

// // Run function when scrolling (for dynamically loaded content)
// window.addEventListener("scroll", () => {
//     setTimeout(analyzeRedditPosts, 5000);
// });




// function analyzeRedditPosts() {
//     console.log("🔎 Scanning Reddit posts...");

//     let posts = document.querySelectorAll("shreddit-post");

//     posts.forEach(post => {
//         // Skip already processed posts
//         if (post.hasAttribute("data-processed")) {
//             return;
//         }

//         // Extract title
//         let titleElement = post.querySelector("h1[aria-label^='Post Title']");
//         let title = titleElement ? titleElement.innerText.trim() : "(No Title)";

//         // Extract post content
//         let contentElement = post.querySelector("div[id$='-post-rtjson-content']") || post.querySelector("div.md");
//         let content = contentElement ? contentElement.innerText.trim() : "(No Content)";

//         // Check if valid data is found
//         if (!title && !content) {
//             console.warn("⚠️ Skipped empty post.");
//             return;
//         }

//         // Log the captured post
//         let postText = `${title}\n${content}`;
//         console.log("📝 Extracted Post:\n", postText);

//         // Send text to the background script for prediction
//         chrome.runtime.sendMessage(
//             { action: "analyzeText", text: postText },
//             response => {
//                 if (response) {
//                     console.log("🔍 Prediction from Flask API:", response.result);

//                     // Highlight self-harm posts in RED, safe posts in GREEN
//                     if (response.result === "Self-harm") {
//                         console.log("🚨 Self-harm detected:", postText);
//                         post.style.backgroundColor = "rgba(235, 7, 11, 0.78)"; // Light red
//                         post.style.border = "3px solid red";
//                     } else {
//                         console.log("✅ No self-harm detected:", postText);
//                         post.style.backgroundColor = "rgba(0, 255, 0, 0.3)"; // Light green
//                         post.style.border = "3px solid green";
//                     }

//                     // ✅ Mark post as processed to prevent duplicate requests
//                     post.setAttribute("data-processed", "true");
//                 } else {
//                     console.error("❌ No response from background script.");
//                 }
//             }
//         );
//     });
// }

// // Run function when page loads
// window.addEventListener("load", analyzeRedditPosts);

// // Run function when scrolling (for dynamically loaded content)
// window.addEventListener("scroll", () => {
//     setTimeout(analyzeRedditPosts, 5000);
// });



function analyzeRedditPosts() {
    console.log("🔎 Scanning Reddit posts...");

    let posts = document.querySelectorAll("shreddit-post");

    posts.forEach(post => {
        // Skip already processed posts
        if (post.hasAttribute("data-processed")) {
            return;
        }

        // Extract title
        let titleElement = post.querySelector("h1[aria-label^='Post Title']");
        let title = titleElement ? titleElement.innerText.trim() : "";

        // Extract post content
        let contentElement = post.querySelector("div[id$='-post-rtjson-content']") || post.querySelector("div.md");
        let content = contentElement ? contentElement.innerText.trim() : "";

        // Ignore homepage elements without real post content
        if ( content.includes("Because you") || content.includes("Popular near you")) {
            //console.warn("⚠️ Skipped non-post content.");
            post.style.backgroundColor = "rgba(218, 212, 212, 0.94)"; // Mark ignored content
            return;
        }

        // Log the captured post
        let postText = `${title}\n${content}`;
        console.log("📝 Extracted Post:\n", postText);

        // Send text to Flask for prediction
        chrome.runtime.sendMessage(
            { action: "analyzeText", text: postText },
            response => {
                if (response) {
                    console.log("🔍 Prediction from Flask API:", response.result);

                    // Highlight based on prediction
                    if (response.result === "Self-harm") {
                        post.style.backgroundColor = "rgba(235, 7, 11, 0.78)"; // Light red
                        post.style.border = "3px solid red";
                    } else {
                        post.style.backgroundColor = "rgba(0, 255, 0, 0.3)"; // Light green
                        post.style.border = "3px solid green";
                    }

                    // Mark as processed
                    post.setAttribute("data-processed", "true");
                } else {
                    console.error("❌ No response from background script.");
                }
            }
        );
    });
}

// Run function when page loads
window.addEventListener("load", analyzeRedditPosts);

// Run function when scrolling (for dynamically loaded content)
window.addEventListener("scroll", () => {
    setTimeout(analyzeRedditPosts, 5000);
});


