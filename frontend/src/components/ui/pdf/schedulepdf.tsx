import { Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";
import { Schedule } from "../../../models/schedule.model";

// Define styles
const styles = StyleSheet.create({
  page: { padding: 20, fontSize: 12, fontFamily: "Helvetica" },
  title: { fontSize: 22, marginBottom: 5, textAlign: "center", fontWeight: "bold", color: "#0a66c2" },
  subtitle: { fontSize: 12, marginBottom: 15, textAlign: "center", color: "#555" },
  table: { width: "100%", borderWidth: 1, borderColor: "#ddd", borderRadius: 5, overflow: "hidden" },
  tableRow: { flexDirection: "row", borderBottomWidth: 1, borderColor: "#ddd", minHeight: 25, alignItems: "center" },
  tableHeader: { backgroundColor: "#0a66c2", color: "white", fontWeight: "bold", textAlign: "center" },
  tableCell: { padding: 6, fontSize: 10, flex: 1, textAlign: "center", borderRightWidth: 1, borderColor: "#ddd" },
  lastCell: { borderRightWidth: 0 },
  evenRow: { backgroundColor: "#f9f9f9" }, // Alternating row color for readability
});

// Function to format time as HH:mm
const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit", hour12: false });
};

// Define the PDF document
const SchedulePDF = ({ schedules }: { schedules: Schedule[] }) => {
  // Sort schedules by date and time
  const sortedSchedules = schedules.sort(
    (a, b) => new Date(a.start_time).getTime() - new Date(b.start_time).getTime()
  );

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Title */}
        <Text style={styles.title}>Your Schedule</Text>
        <Text style={styles.subtitle}>Exported on {new Date().toLocaleDateString("de-DE")}</Text>

        {/* Table Header */}
        <View style={[styles.tableRow, styles.tableHeader]}>
          <Text style={styles.tableCell}>Date</Text>
          <Text style={styles.tableCell}>Time</Text>
          <Text style={styles.tableCell}>Title</Text>
          <Text style={styles.tableCell}>Description</Text>
          <Text style={[styles.tableCell, styles.lastCell]}>Location</Text>
        </View>

        {/* Table Rows */}
        {sortedSchedules.length === 0 ? (
          <Text style={{ marginTop: 10, textAlign: "center", fontSize: 14 }}>No schedule available</Text>
        ) : (
          sortedSchedules.map((schedule, index) => (
            <View key={index} style={[styles.tableRow, index % 2 === 0 ? styles.evenRow : {}]}>
              <Text style={styles.tableCell}>
                {new Date(schedule.start_time).toLocaleDateString("de-DE")}
              </Text>
              <Text style={styles.tableCell}>
                {formatTime(schedule.start_time.toString())} - {formatTime(schedule.end_time.toString())}
              </Text>
              <Text style={styles.tableCell}>{schedule.title}</Text>
              <Text style={styles.tableCell}>{schedule.description || "N/A"}</Text>
              <Text style={[styles.tableCell, styles.lastCell]}>{schedule.location || "N/A"}</Text>
            </View>
          ))
        )}
      </Page>
    </Document>
  );
};

export default SchedulePDF;
