import { PDFDownloadLink } from "@react-pdf/renderer";
import SchedulePDF from "../../components/ui/pdf/schedulepdf"; // Import the PDF component
import { Schedule } from "../../models/schedule.model";

const ExportPDFButton = ({ schedules }: { schedules: Schedule[] }) => {
  return (
    <PDFDownloadLink
      document={<SchedulePDF schedules={schedules} />}
      fileName="zeitplan.pdf"
      className="text-black px-4 py-2 transition hover:text-blue-800 rounded-lg"
    >
      {({ loading }) => (loading ? "Generating PDF..." : "Download PDF")}
    </PDFDownloadLink>
  );
};

export default ExportPDFButton;
