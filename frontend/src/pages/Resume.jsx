import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Download, Upload, RotateCcw } from "lucide-react";
import { Button } from "../components/ui/button";
import ResumeUpload from "../components/ResumeUpload";
import ResumeParsing from "../components/ResumeParsing";
import ATSAnalysis from "../components/ATSAnalysis";
import { parseResume, analyzeATS } from "../lib/resumeAnalyzer";

export default function Resume() {
  const { user } = useApp();
  const nav = useNavigate();
  const [file, setFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [parsedData, setParsedData] = useState(null);
  const [analysis, setAnalysis] = useState(null);

  if (!user) {
    nav("/auth");
    return null;
  }

  const handleUpload = async (uploadedFile) => {
    setIsLoading(true);
    setFile(uploadedFile);

    try {
      // Parse resume
      const data = await parseResume(uploadedFile);
      setParsedData(data);

      // Analyze ATS
      const atsAnalysis = analyzeATS(data, user.skills || []);
      setAnalysis(atsAnalysis);
    } catch (error) {
      console.error("Error analyzing resume:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setParsedData(null);
    setAnalysis(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-foreground mb-2">Resume Analysis</h1>
        <p className="text-muted-foreground">
          Upload your resume to get ATS compatibility scores and personalized recommendations
        </p>
      </motion.div>

      {!file ? (
        <ResumeUpload onUpload={handleUpload} isLoading={isLoading} />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="space-y-6"
        >
          {/* Header with file info and actions */}
          <div className="bg-card border border-border rounded-xl p-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-orange-500/10 text-orange-600 flex items-center justify-center">
                <Upload className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold text-foreground">{file.name}</p>
                <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(1)} KB</p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={handleReset}
              className="flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Upload New
            </Button>
          </div>

          {/* Analysis Results */}
          {analysis && (
            <>
              <ATSAnalysis analysis={analysis} />
              <ResumeParsing data={parsedData} />
            </>
          )}

          {/* Loading State */}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-card border border-border rounded-xl p-12 text-center"
            >
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                <p className="text-muted-foreground">Analyzing your resume...</p>
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}
