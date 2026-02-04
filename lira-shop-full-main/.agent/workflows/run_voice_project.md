---
description: Run the Lira Voice AI Chatbot Project
---

This workflow helps you run the backend server and frontend application.

1. **Start the Backend Server**
   I will start the Flask server which handles the Chat, Voice STT, and TTS.
   ```powershell
   cd d:\lira-shop-full\lira-shop-full-main\project
   python app.py
   ```

2. **Start the Frontend**
   Open a new terminal and run the React frontend.
   ```powershell
   cd d:\lira-shop-full\lira-shop-full-main\frontend
   npm run dev
   ```

3. **Run Simulation & Generate Report**
   To generate the cost analysis PDF:
   ```powershell
   cd d:\lira-shop-full\lira-shop-full-main\project
   python simulation.py
   python report_generator.py
   ```
