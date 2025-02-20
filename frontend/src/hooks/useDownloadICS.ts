// useDownloadICS.ts
import { useState } from 'react';

const useDownloadICS = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const downloadICS = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Make a GET request to your backend to fetch the ICS file
      const response = await fetch("http://localhost:4000/generate-ics", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      // Check if the response is okay
      if (!response.ok) {
        throw new Error("Failed to generate ICS file");
      }

      // Create a Blob from the response
      const blob = await response.blob();

      // Create a link element to trigger the download
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "schedule.ics"; // Filename for the ICS file
      link.click();
    } catch (error) {
      setError("Error downloading ICS file");
      console.error("Error downloading ICS file:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return { downloadICS, isLoading, error };
};

export default useDownloadICS;
