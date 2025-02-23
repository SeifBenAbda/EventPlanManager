import { PDFDownloadLink } from "@react-pdf/renderer";
import SchedulePDF from "../../components/ui/pdf/schedulepdf"; // Import the PDF component
import { Schedule } from "../../models/schedule.model";
import  Button from "./Button"; // Import ShadCN Button
import { ArrowDownToLine } from 'lucide-react';

const ExportPDFButton = ({ schedules }: { schedules: Schedule[] }) => {
  return (
    <PDFDownloadLink
      document={<SchedulePDF schedules={schedules} />}
      fileName="zeitplan.pdf"
    >
      {({ loading }) => (
        <Button variant="secondary" className="text-black hover:text-blue-800">
          <ArrowDownToLine /> {loading ? "Generating PDF..." : "Save as PDF"}
        </Button>
      )}
    </PDFDownloadLink>
  );
};

export default ExportPDFButton;
