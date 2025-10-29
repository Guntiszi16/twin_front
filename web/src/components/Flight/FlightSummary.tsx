import { ReactComponent as FlightIcon } from "@twin-shared/lib/assets/flight.svg";
import { ThemeContext } from "../../providers";
import { useContext } from "react";
interface SummaryProps {
  arrival_airport: string;
  arrival_time: string;
  departure_airport: string;
  departure_time: string;
  duration: string;
  next_day: string;
  number_of_stops: string;
  price: string;
}

const style1 = `text-black font-medium`;
const style2 = `text-gray-500`;
const fontSizeForStyle1 = 14;
const fontSizeForStyle2 = 10;

const FlightImage = () => {
  return <FlightIcon className={"rotate-90 w-[12px]"} />;
};

export const FlightSummary = ({ args }: { args: SummaryProps }) => {
  const { theme, fontScale } = useContext(ThemeContext);

  if (!args) return <></>;

  return (
    <div className="flex gap-[20px] items-center justify-between font-calibri min-w-max">
      <div className="flex-grow">
        <div className={`flex items-center justify-between ${style1}`} style={{ fontSize: fontSizeForStyle1 * fontScale }}>
          <span style={{ color: theme.colors.textPrimary }}>
            {args.departure_time}
          </span>
          <div className="flex">
            <span style={{ color: theme.colors.textPrimary }}>
              {args.arrival_time}
            </span>
            <span
              style={{ color: theme.colors.textPrimary, fontSize: fontSizeForStyle2 * fontScale }}
            >
              {args.next_day}
            </span>
          </div>
        </div>

        <div
          className={`flex items-center justify-between ${style2} gap-[5px]`}
          style={{ fontSize: fontSizeForStyle2 * fontScale }}
        >
          <span className="text-gray-500">{args.departure_airport}</span>
          <FlightImage  />
          <span className="text-gray-500">{args.duration}</span>
          <FlightImage />
          <span className="text-gray-500">{args.arrival_airport}</span>
        </div>
      </div>

      <div className="">
        <div className={`${style1}`}  style={{ color: theme.colors.textPrimary, fontSize: fontSizeForStyle1 * fontScale  }}>{args.price}</div>
        <div className={`${style2} text-gray-500`} style={{ fontSize: fontSizeForStyle2 * fontScale }}>{args.number_of_stops}</div>
      </div>
    </div>
  );
};
