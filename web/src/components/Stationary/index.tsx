import { Card, Typography } from "@mui/material";
import { useContext, useRef, useState } from "react";

import { IMessage, OS } from "@twin-shared";
import { StationaryActionType, StationaryPositionType } from "@twin-shared";
import { Collapse } from "react-collapse";

import { AntdIcon } from "../AntdIcon";
import { UiComponent } from "../../features/message/UiComponent";
import { useOnClickOutside } from "../../hooks";
import { AppContext, ThemeContext } from "../../providers";
import "./styles.css";

export const Stationary = ({
  component,
  iconname,
}: {
  component: any;
  iconname: string;
}) => {
  const { theme } = useContext(ThemeContext);
  const { header, content, action, position, message_id } = component;
  const [expanded, setExpanded] = useState(false);
  const ref = useRef(null);
  useOnClickOutside(ref, () => setExpanded(false));
  const { os } = useContext(AppContext);

  if (action === StationaryActionType.HIDE) return <></>;
  let positionClassName = "";
  if (position === StationaryPositionType.TOP_LEFT) {
    positionClassName =
      "top-1 lg:left-HORIZONTAL_MARGIN md:left-[10%] left-[5%]";
  } else if (position === StationaryPositionType.TOP_RIGHT) {
    positionClassName =
      "top-1 lg:right-HORIZONTAL_MARGIN md:right-[10%] right-[5%]";
  } else {
    return <></>;
  }

  const headerPayload = {
    payload: header,
    id: component.comp_id,
  } as unknown as IMessage;

  // approximate width of letter 'e' for left padding
  const ePadding = "0.5em";

  return (
    <>
      {/* Blur & block all background when expanded */}
      {expanded && (
        <div
          onClick={() => setExpanded(false)}
          className="fixed inset-0 z-[2] backdrop-blur-sm bg-black/10"
        />
      )}

      <div className={`fixed ${positionClassName} z-[2]`} ref={ref}>
        <div
          onClick={() => setExpanded(!expanded)}
          className="cursor-pointer text-white p-[2px] bg-gray-500 rounded-[5px]"
          style={{
            backgroundColor:
              iconname === "ShoppingCart" ? theme.colors.primary : theme.colors.secondary,
          }}
        >
          <AntdIcon type={iconname} className="text-[30px]" />
        </div>
        <div className="relative">
          <div
            style={{
              scrollbarWidth: "none", // Hides scrollbar in Firefox
              overflowX: "auto", // Allows horizontal scrolling
              overflowY: "hidden", // Disables vertical scrolling
              msOverflowStyle: "none", // Hides scrollbar in IE/Edge
            }}
            className={`no-scrollbar w-fit absolute ${positionClassName} overflow-auto overflow-y-hidden`}
          >
            <Card
              className={"cart-wrapper"}
              style={{
                backgroundColor: theme.colors.background,
                position: "relative",
                minWidth: 320,
                marginBottom: 1,
                paddingTop:0,
                paddingBottom:0,
                marginTop:0,
                paddingRight: ePadding,
                // OUTER CARD: round all four corners
                borderTopLeftRadius: 20,
                borderTopRightRadius: 20,
                borderBottomLeftRadius: 20,
                borderBottomRightRadius: 20,
              }}
            >
              <Typography
                component="div"
                sx={{
                  whiteSpace: "pre-wrap",
                  fontSize: "1rem",
                  color: "black",
                  "@media (max-width: 600px)": {
                    fontSize: "1rem",
                  },
                  "@media (max-width: 400px)": {
                    fontSize: "0.8rem",
                  },
                  "@media (max-width: 300px)": {
                    fontSize: "0.7rem",
                  },
                  "@media (max-width: 200px)": {
                    fontSize: "0.6rem",
                  },
                }}
              >
                <Collapse isOpened={expanded}>
                  <div>
                    {/* Header row with extra left padding */}
                    <div className="flex justify-between px-1" style={{ paddingLeft: ePadding, paddingTop: "0.5rem", paddingBottom:0 }}>
                      <div
                        onClick={() => setExpanded(false)}
                        className="cursor-pointer"
                      >
                        <AntdIcon
                          type={expanded ? `CaretDownFilled` : `CaretRightFilled`}
                          className={`text-xs !text-black pr-1`}
                        />
                      </div>
                      <div className="flex-grow">
                        <UiComponent
                          message_id={message_id}
                          message={headerPayload}
                        />
                      </div>
                    </div>
                  </div>
                  {/* Content with matching left/top/bottom padding */}
                  <div className="no-scrollbar mb-1 max-h-[85vh] overflow-auto" style={{ paddingLeft: ePadding, paddingTop: "0rem", paddingBottom: "0.5rem" }}>
                    <UiComponent
                      message_id={message_id}
                      message={{ payload: content } as IMessage}
                    />
                  </div>
                </Collapse>
              </Typography>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
};
