import { useEffect, useState } from "react";
import axios from "axios";
import {
  FaHistory,
  FaUserCircle,
  FaClock,
} from "react-icons/fa";

function ActivityLogs() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/activities"
      );

      setLogs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="p-5">

      {/* Header */}
      <div className="mb-6">

        <h2 className="flex items-center gap-3 text-2xl font-semibold text-slate-900 mb-2">
          <FaHistory />
          Activity Logs
        </h2>

        <p className="text-slate-500">
          Track all CRM actions and history.
        </p>

      </div>


      {/* Empty State */}
      {logs.length === 0 ? (

        <div className="
          bg-white
          p-10
          rounded-xl
          text-center
          shadow-sm
          text-slate-500
        ">
          No activity found.
        </div>

      ) : (

        logs.map((log) => (

          <div
            key={log._id}
            className="
              bg-white
              rounded-xl
              p-5
              mb-4
              shadow-sm
              border-l-4
              border-blue-600
            "
          >

            {/* Top Section */}
            <div className="
              flex
              justify-between
              items-center
            ">

              <div>

                <h4 className="
                  m-0
                  text-lg
                  font-semibold
                  text-slate-900
                ">
                  {log.action}
                </h4>


                <p className="
                  mt-2
                  text-slate-600
                ">
                  {log.details}
                </p>

              </div>


              <FaUserCircle
                size={32}
                className="text-slate-400"
              />

            </div>


            {/* Bottom Details */}
            <div className="
              mt-4
              flex
              gap-5
              text-sm
              text-slate-500
              items-center
            ">

              <span>
                📁 {log.module}
              </span>


              <span className="
                flex
                items-center
                gap-2
              ">
                <FaClock />

                {new Date(
                  log.createdAt
                ).toLocaleString()}

              </span>

            </div>


          </div>

        ))

      )}

    </div>
  );
}

export default ActivityLogs;