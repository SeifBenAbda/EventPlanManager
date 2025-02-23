import { Request, Response } from "express";
import ics, { EventAttributes } from "ics";
import getClientPromise from "../../lib/mongodb";
import { ObjectId } from "mongodb"; // Import ObjectId

const parseISOToArray = (isoString: string): [number, number, number, number, number] => {
  const date = new Date(isoString);
  return [
    date.getFullYear(),
    date.getMonth() + 1, // JS months are 0-based
    date.getDate(),
    date.getHours(),
    date.getMinutes(),
  ];
};

export const generateICS = async (req: Request, res: Response): Promise<void> => {
  try {
    console.log('Entering generateICS function');  // Log when the function starts

    // Extract userRole and userId from the request body (added more detailed logging)
    const userRole = req.body.callerRole;
    const userId = req.body.callerId;

    console.log('User Role:', userRole);   // Log user role
    console.log('User ID:', userId);       // Log user ID

    const client = await getClientPromise();
    console.log('MongoDB client connected');  // Log after client is connected

    const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
    const db = client.db(dbName);

    let schedules;

    // Admin gets all schedules, User gets their own
    if (userRole === 'admin') {
      console.log('Fetching all schedules for admin...');
      schedules = await db.collection("schedules").find().toArray();
    } else if (userRole === 'user') {
      console.log(`Fetching schedules for user with ID: ${userId}`);
      schedules = await db.collection('schedules').find({ participants: new ObjectId(userId) }).toArray();
    }

    console.log('Schedules fetched:', schedules);

    // If no schedules were found, return an error
    if (!schedules || schedules.length === 0) {
      console.log('No schedules found.');
      res.status(404).send("No schedules found.");
      return
    }

    // Now we map the schedules to events
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const events: EventAttributes[] = schedules.map((schedule: any) => {
      if (!schedule.start_time || !schedule.end_time) {
        console.warn(`Schedule missing start or end time: ${schedule._id}`);
        return null; // Skip invalid events
      }

      // Validate ObjectId before using it
      if (!ObjectId.isValid(schedule._id)) {
        console.warn(`Invalid ObjectId detected: ${schedule._id}`);
        return null;
      }

      return {
        title: schedule.title || 'No Title',
        description: schedule.description || 'No Description',
        location: schedule.location || 'No Location',
        start: parseISOToArray(schedule.start_time),
        end: parseISOToArray(schedule.end_time),
      };
    }).filter(event => event !== null); // Remove invalid events

    console.log('Generated events for ICS:', events);
    

    console.log('ICS Object:', ics);


    // Create the ICS file
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ics.createEvents(events, (error: any, value: any) => {
      if (error) {
        console.error("Error generating ICS:", error);
        return res.status(500).send("Error generating calendar file");
      }

      console.log("Generated ICS content:", value);  // Log the generated ICS content

      res.setHeader("Content-Disposition", "attachment; filename=schedule.ics");
      res.setHeader("Content-Type", "text/calendar");
      res.send(value);
    });

  } catch (error) {
    console.error("Error in generateICS:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
