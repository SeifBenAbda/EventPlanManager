import { useState, useEffect } from 'react';

const useGenerateICSLink = () => {
  const [icsLink, setIcsLink] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchJwtToken = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const token = localStorage.getItem('token');
        
        if (!token) {
          throw new Error("JWT token is missing.");
        }

        const generatedLink = `https://profound-hare-trivially.ngrok-free.app/ics/generateics?token=${token}`;
        setIcsLink(generatedLink);
      } catch (error) {
        setError("Error generating ICS link.");
        console.error("Error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchJwtToken();
  }, []);

  return { icsLink, isLoading, error };
};

export default useGenerateICSLink;
