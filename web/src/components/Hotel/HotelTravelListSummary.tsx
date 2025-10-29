import React, { useContext } from "react";
import { ReactComponent as HomeSvg } from "@twin-shared/lib/assets/home.svg";
import { ThemeContext } from "../../providers";
import { defaultFontSize } from "../../utility";

interface HotelTravelListSummaryProps {
  location: string;
  checkin_date: string;
  checkin_time: string;
  price: string;
  checkout_date: string;
  checkout_time: string;
  price_base: string;
  rating: string;
  hotel_name: string;
}

const style1 = " text-black";
const style2 = " text-gray-600";
const fontSizeForStyle1 = 14;
const fontSizeForStyle2 = 12;

export const HotelTravelListSummary = ({ component }: { component: any }) => {
  const args: HotelTravelListSummaryProps = component.args;
  const { theme, fontScale } = useContext(ThemeContext);

  return (
    <div className="font-calibri min-w-max">
      <div
        className="flex gap-[5px] items-center"
        style={{ color: theme.colors.textPrimary }}
      >
        <HomeSvg />

        <div className="flex gap-[5px] flex-grow">
          <div className={style1} style={{ color: theme.colors.textPrimary, fontSize: fontSizeForStyle1 * fontScale  }}>
            {args.location}
          </div>
          <div>
            <div>
              <span
                className={style1}
                style={{ color: theme.colors.textPrimary, fontSize: fontSizeForStyle1 * fontScale  }}
              >
                {args.checkin_date}
              </span>
              <span> </span>
              <span
                className={style2}
                style={{ color: theme.colors.textSecondary, fontSize: fontSizeForStyle2 * fontScale  }}
              >
                {args.checkin_time}
              </span>
            </div>

            <div>
              <span
                className={style1}
                style={{ color: theme.colors.textPrimary, fontSize: fontSizeForStyle1 * fontScale  }}
              >
                {args.checkout_date}
              </span>
              <span> </span>
              <span
                className={style2}
                style={{ color: theme.colors.textSecondary, fontSize: fontSizeForStyle2 * fontScale  }}
              >
                {args.checkout_time}
              </span>
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className={style1} style={{ color: theme.colors.textPrimary, fontSize: fontSizeForStyle1 * fontScale  }}>
            {args.price}
          </div>
          <div className={style2} style={{ color: theme.colors.textSecondary, fontSize: fontSizeForStyle2 * fontScale  }}>
            {args.price_base}
          </div>
        </div>
      </div>

      <div className="flex gap-[5px] items-center">
        <div className="text-white bg-gray-500 px-[4px] rounded-[3px] leading-[15px]" style={{fontSize: defaultFontSize * fontScale, padding: 4 * fontScale  }}>
          {args.rating}
        </div>
        <div className="truncate  text-gray-600 " style={{fontSize: fontSizeForStyle1 * fontScale  }}>
          {args.hotel_name}
        </div>
      </div>
    </div>
  );
};
