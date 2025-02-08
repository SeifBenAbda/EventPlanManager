import Header from "@/design/organisms/Header";
import { useParams } from "react-router-dom";

const MessagePage = () => {    
    const ticketId = useParams().ticketId;    
    return (
        <div>
            <Header />
            <p>Messages for ticket {ticketId}</p>
        </div>
    );
}

export default MessagePage;