import React, { useContext } from "react";
import { ThemeContext } from "../../providers";
import { defaultFontSize } from "../../utility";

interface HotelSummaryProps {
  photo: string;
  rating: number | string;
  reviews: string;
  price: string;
  price_base: string;
  location: string;
  hotel_name: string;
  highlights: [];
}

const fontSizeForStyle1 = 10;
const fontSizeForStyle2 = 12;
const fontSizeForStyle3 = 14;
const fontSizeForStyle4 = 16;
const fontSizeForStyle5 = 18;
const fontSizeForStyle6 = 20;

export const HotelSummary = ({ component }: { component: any }) => {
  const args: HotelSummaryProps = component.args;
  const { theme, fontScale } = useContext(ThemeContext);
  const uiArgs = component.ui_args ?? {};

  return (
    <div className="p-[5px] font-calibri min-w-max" style={uiArgs}>
      <div className="flex gap-[10px]">
        <div className="w-[120px] h-[90px] flex items-center justify-center overflow-hidden">
          <img src={args.photo} />
        </div>

        <div className="flex-grow">
          <div className="flex gap-[5px] justify-between">
            <div>
              <div className="bg-[#555] text-white w-fit border border-gray-300 rounded-[3px]" style={{fontSize: defaultFontSize * fontScale, padding: 1 * fontScale  }}>
                {" "}
                {args.rating}{" "}
              </div>
              <div
                style={{ color: theme.colors.textSecondary, fontSize: fontSizeForStyle1 * fontScale  }}
              >
                {args.reviews}
              </div>
            </div>

            <div>
              <div
                className="text-right font-medium"
                style={{ color: theme.colors.textPrimary,  fontSize: fontSizeForStyle3 * fontScale  }}
              >
                {args.price}
              </div>
              <div
                className="text-right"
                style={{ color: theme.colors.textSecondary,  fontSize: fontSizeForStyle1 * fontScale  }}
              >
                {args.price_base}
              </div>
            </div>
          </div>
          <div
            style={{ color: theme.colors.textSecondary, fontSize: fontSizeForStyle2 * fontScale  }}
          >
            {args.location}
          </div>
        </div>
      </div>

      <div
        className="font-medium leading-[20px] max-w-[250px]"
        style={{ color: theme.colors.textPrimary, fontSize: fontSizeForStyle5 * fontScale  }}
      >
        {args.hotel_name}
      </div>

      <div
        style={{ color: theme.colors.textSecondary, fontSize: fontSizeForStyle2 * fontScale  }}
      >
        {args.highlights.join(" - ")}
      </div>
    </div>
  );
};
