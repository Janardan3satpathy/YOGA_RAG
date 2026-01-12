# **🧘 Yoga RAG Micro-App: "Ask Me Anything About Yoga"**

This is a full-stack AI-powered micro-product that uses **Retrieval-Augmented Generation (RAG)** to answer yoga-related queries. It features a mandatory **Safety Layer** to protect users with medical conditions.

## **🚀 Features**

* **RAG Pipeline:** Context-aware answers using a knowledge base of 20+ yoga articles.  
* **Safety Filter:** Automatically detects risky queries (pregnancy, injuries, high blood pressure) and provides medical disclaimers.  
* **Data Logging:** Every interaction is stored in MongoDB for analysis.  
* **Source Transparency:** The UI clearly displays which articles were used to generate the answer.  
* **Mobile Ready:** Built with React Native to provide a native `.apk` experience.

---

## **🛠️ Tech Stack**

* **Frontend:** React Native (Mobile)  
* **Backend:** Node.js \+ Express  
* **AI Model:** Google Gemini 1.5 Flash (Free Tier)  
* **Database:** MongoDB Atlas  
* **Vector Logic:** Keyword-based semantic filtering (Simulated Vector Store)

---

## **🏗️ Architecture**

The app follows a strict sequence to ensure safety:

1. **User Query:** User asks a question via the mobile app.  
2. **Safety Guard:** The backend scans the query for medical keywords.  
3. **Retrieval:** Relevant yoga data is fetched from the local knowledge base.  
4. **Augmentation:** The AI is prompted with the "Context" \+ "Safety Status" \+ "User Query."  
5. **Logging:** The result is saved to MongoDB.

---

## **📋 Setup Instructions**

### **1\. Prerequisites**

* Node.js installed.  
* A Google AI Studio API Key (for Gemini).  
* A MongoDB Atlas connection string.

### **2\. Backend Setup**

1. Navigate to `/backend`.  
2. Install dependencies: `npm install`.

Create a `.env` file and add:  
Plaintext  
PORT=5000  
MONGO\_URI=your\_mongodb\_connection\_string  
GEMINI\_API\_KEY=your\_gemini\_api\_key

3.   
4. Start the server: `node server.js`.

### **3\. Frontend Setup**

1. Navigate to `/frontend`.  
2. Install dependencies: `npm install`.  
3. Update the API URL in your code to your local IP address (e.g., `http://192.168.x.x:5000`).  
4. Run the app: `npx react-native run-android`.

---

## **🛡️ Safety Logic Description**

Our safety layer uses a **Heuristic Keyword Detection** system.

* **Triggers:** `['pregnant', 'hernia', 'glaucoma', 'surgery', 'blood pressure', 'injury']`.  
* **Behavior:** When a trigger is detected, the `isUnsafe` flag is set to `true`. The LLM is then forced to prioritize a medical disclaimer and suggest only gentle, restorative modifications instead of the standard pose instructions.

---

## **📝 AI Prompt Log**

As per the evaluation requirements, here are the prompts used to develop this application with the help of Gemini:

1. "Build a full-stack AI micro-product for Yoga RAG."  
2. "Generate a sample dataset of 10 Yoga Poses with Contraindications in JSON format."  
3. "Create a Node.js/Express route that handles safety filtering before calling an LLM."  
4. "Convert the OpenAI backend code to use the Google Gemini 1.5 Flash API."  
5. "Write a CSS configuration for a React UI that highlights unsafe responses in red."  
6. "Provide step-by-step instructions for generating a signed APK in React Native."

