import React, { useState, useEffect } from "react";
import "./Reports.css";
import { FileText, Download } from "lucide-react"; // icons

const Reports = () => {
  const [reports, setReports] = useState([]);

  // Mock fetch function - replace with actual API call
  useEffect(() => {
    // Simulate fetching reports from backend
    const fetchedReports = [
      {
        id: 1,
        school: "Govt.High School",
        title: "Training Summary",
        date: "2026-01-15",
        status: "Submitted",
        fileUrl: "/reports/report1.pdf",
      },
      {
        id: 2,
        school: "Model School",
        title: "Training Summary",
        date: "2026-01-17",
        status: "Pending",
        fileUrl: "/reports/report2.pdf",
      },
      {
        id: 3,
        school: "Primary School",
        title: "Training Summary",
        date: "2026-01-20",
        status: "Submitted",
        fileUrl: "/reports/report3.pdf",
      },
    ];
    setReports(fetchedReports);
  }, []);

  return (
    <div className="reports-container">
      <h2>Reports Received from Schools</h2>
      {reports.length === 0 ? (
        <p>No reports received yet.</p>
      ) : (
        <div className="reports-table">
          <div className="reports-header">
            <span>School</span>
            <span>Report Title</span>
            <span>Date</span>
            <span>Status</span>
            <span>Actions</span>
          </div>
          {reports.map((report) => (
            <div key={report.id} className="report-row">
              <span>{report.school}</span>
              <span>{report.title}</span>
              <span>{report.date}</span>
              <span className={`status ${report.status.toLowerCase()}`}>
                {report.status}
              </span>
              <span className="actions">
                <a href={report.fileUrl} target="_blank" rel="noopener noreferrer">
                  <FileText size={18} /> View
                </a>
                <a href={report.fileUrl} download>
                  <Download size={18} /> Download
                </a>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Reports;

