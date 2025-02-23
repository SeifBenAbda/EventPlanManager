import { useState } from "react";
import Button from "../design/atoms/Button";
import Heading from "../design/atoms/Heading";
import Text from "../design/atoms/Text";
import Header from "../design/organisms/Header";
import { ArrowLeftCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import useGenerateICSLink from "../hooks/useGenerateICSLink"; // Importing the custom hook

const SubscribePage = () => {
  const navigate = useNavigate();
  const { icsLink, isLoading, error } = useGenerateICSLink(); // Using the hook

  const [isLinkCopied, setIsLinkCopied] = useState<boolean>(false);

  const handleCopyClick = () => {
    if (icsLink) {
      navigator.clipboard.writeText(icsLink).then(() => {
        setIsLinkCopied(true);
        setTimeout(() => setIsLinkCopied(false), 2000);
      });
    }
  };

  return (
    <div>
      <Header />
      <div className="max-w-4xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <Heading level="h1" className="text-3xl font-semibold text-gray-800">
            How to Subscribe to a Calendar on iPhone
          </Heading>
          <Button
            variant="ghost"
            className="flex items-center gap-2 text-gray-700"
            onClick={() => navigate("/schedule")}
          >
            <ArrowLeftCircle className="h-5 w-5" />
            Back
          </Button>
        </div>

        <div className="space-y-6">
        <section>
            <Heading level="h2" className="text-xl font-semibold text-gray-700">
              Step 1: Copy the ICS Link
            </Heading>
            <Text className="text-gray-600">
              Copy the ICS link below to add the calendar to your iPhone:
            </Text>
            {isLoading ? (
              <Text className="text-gray-600">Generating link...</Text>
            ) : error ? (
              <Text className="text-red-600">{error}</Text>
            ) : icsLink ? (
              <div className="flex items-center space-x-4 mt-4">
                <Text className="text-gray-600 truncate max-w-xs">{icsLink}</Text>
                <Button onClick={handleCopyClick} variant="default">
                  {isLinkCopied ? "Copied!" : "Copy Link"}
                </Button>
              </div>
            ) : (
              <Text className="text-gray-600">No link available.</Text>
            )}
          </section>

          <section>
            <Heading level="h2" className="text-xl font-semibold text-gray-700">
              Step 2: Open Calendar App
            </Heading>
            <Text className="text-gray-600">
              Open the built-in Calendar app on your iPhone.
            </Text>
          </section>

          <section>
            <Heading level="h2" className="text-xl font-semibold text-gray-700">
              Step 3: Tap "Add Calendars"
            </Heading>
            <Text className="text-gray-600">
                Tap Calendars at the bottom of the screen, then tap Add Calendar on the bottom left.
            </Text>
          </section>

          <section>
            <Heading level="h2" className="text-xl font-semibold text-gray-700">
              Step 4: Choose "Add Subscription Calendar"
            </Heading>
            <Text className="text-gray-600">
                Tap Add Subscription Calendar, paste the URL you have copied, then click Subscribe.
            </Text>
          </section>

        </div>
      </div>
    </div>
  );
};

export default SubscribePage;
