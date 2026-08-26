import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";

import ResumeUpload from "./pages/ResumeUpload";
import ResumeAnalysis from "./pages/ResumeAnalysis";
import ResumeHistory from "./pages/ResumeHistory";

import Interview from "./pages/Interview";
import Roadmap from "./pages/Roadmap";
import SkillGap from "./pages/SkillGap";

import DeveloperProfile from "./pages/DeveloperProfile";
import CodingProgress from "./pages/CodingProgress";

import CompanyPreparation from "./pages/CompanyPreparation";


function App(){

    return(

        <BrowserRouter>

            <Routes>


                <Route 
                    path="/"
                    element={<Login/>}
                />

                <Route
                    path="/register"
                    element={<Register/>}
                />


                <Route
                    path="/dashboard"
                    element={<Dashboard/>}
                />


                <Route
                    path="/profile"
                    element={<Profile/>}
                />


                <Route
                    path="/resume"
                    element={<ResumeUpload/>}
                />


                <Route
                    path="/resume-analysis"
                    element={<ResumeAnalysis/>}
                />


                <Route
                    path="/history"
                    element={<ResumeHistory/>}
                />


                <Route
                    path="/skill-gap"
                    element={<SkillGap/>}
                />


                <Route
                    path="/roadmap"
                    element={<Roadmap/>}
                />


                <Route
                    path="/interview"
                    element={<Interview/>}
                />


                <Route
                    path="/developer"
                    element={<DeveloperProfile/>}
                />


                <Route
                    path="/coding"
                    element={<CodingProgress/>}
                />

                <Route
                    path="/company"
                    element={<CompanyPreparation />}
                />


            </Routes>


        </BrowserRouter>

    );

}


export default App;