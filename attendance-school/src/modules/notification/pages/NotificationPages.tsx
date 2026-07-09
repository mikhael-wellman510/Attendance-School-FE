import { sessionService } from "@/modules/auth/services/session-service";
import React from "react";

const NotificationPages = () => {
  console.log("info get user : ", sessionService.getUser());

  return (
    <div>
      <p>Notification Pages</p>
    </div>
  );
};

export default NotificationPages;
