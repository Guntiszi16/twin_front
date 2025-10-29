import { useContext } from "react";
import { ThemeContext } from "../../providers";
import {FlightSegment} from "./FlightSegment";

interface FlightMultiSegmentProps {
    departure_date: string,
    price: string,
    layovers: [],
}

const style1 = "text-black truncate";
const fontSizeForStyle1 = 12;
export const FlightMultiSegment = ({ args, children, render }: { args: FlightMultiSegmentProps, children: any, render: (any) => any }) => {
    const {theme, fontScale} = useContext(ThemeContext);

    return (
        <div className="font-calibri min-w-max">
            <div className="flex justify-between items-center">
                <div className={`${style1}`} style={{ color: theme.colors.textPrimary, fontSize: fontSizeForStyle1 * fontScale }}>{`Depart ${args.departure_date}`}</div>
            </div>

            {
                children.map((child, index) => {
                    return (
                        <div key={index} style={{ color: theme.colors.textPrimary }} >
                            <FlightSegment args={child.args} />
                            {
                                args.layovers[index] &&
                                <div className={`${style1}`} style={{ color: theme.colors.textPrimary, fontSize: fontSizeForStyle1 * fontScale }}>{`${args.layovers[index]} layover`}</div>
                            }
                        </div>
                    )
                })
            }
        </div>
    )
}