import { useContext, useState } from "react";
import { ThemeContext } from "../../providers";
import { Button } from "antd";
import { defaultFontSize } from "../../utility";

export const List = ({
  component,
  render,
}: {
  component: any;
  render: (any) => any;
}) => {
  // More robust swapcolor detection - check multiple possible sources
  const swapcolor = component?.swapcolor;
  const { theme, fontScale } = useContext(ThemeContext);
  const { batch_size: batchSize, children } = component;
  const data = children || [];
  const uiArgs = component.ui_args?.web ?? {};
  const [visibleCount, setVisibleCount] = useState(batchSize);
  const visibleData =  batchSize && batchSize>1 ?  data.slice(0, visibleCount) : data

  const canShowMore = visibleCount < data.length;
  const canShowLess = visibleCount > batchSize;

  const handleShowMore = () => {
    setVisibleCount((prevCount) =>
      Math.min(prevCount + batchSize, data.length)
    );
  };

  const handleShowLess = () => {
    setVisibleCount((prevCount) => Math.max(prevCount - batchSize, batchSize));
  };

  const renderButtons = () => (
    <div style={{ flexDirection: "row" }}>
      <Button
        disabled={!canShowMore}
        onClick={handleShowMore}
        className="rounded-[5px] max-[28px] h-auto"
        style={{
          backgroundColor: 'white',
          color: 'black',
          opacity: canShowMore ? 1 : 0.6,
          fontSize: defaultFontSize * fontScale
        }}
      >
        Show More
      </Button>
      <Button
        disabled={!canShowLess}
        onClick={handleShowLess}
        className="rounded-[5px] max-[28px] h-auto m-[5px]"
        style={{
          backgroundColor: 'white',
          color: 'black',
          opacity: canShowLess ? 1 : 0.6,
          fontSize: defaultFontSize * fontScale
        }}
      >
        Show Less
      </Button>
    </div>
  );

  // Define consistent margin width (width of letter 'e') - reduced for compactness
  const marginWidth = '0.3em';

  return (
    <div style={{ 
      padding: 0, 
      ...uiArgs 
    }}>
      {visibleData.map((child, index) => {
        // Base style with consistent left margin for all items
        let rowStyle: React.CSSProperties = { 
          backgroundColor: "transparent",
          paddingLeft: marginWidth,// Consistent left margin for all items  // Reduced bottom padding      // Reduced height for compactness
          borderTopLeftRadius: 0,
          borderTopRightRadius: 20,
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
        };

        // Apply alternating colors if requested
        if (swapcolor) {
          const isGrey = index % 2 === 0;
           // match mobile odd->grey
          if (isGrey) {
            rowStyle = {
              ...rowStyle,
              backgroundColor: theme.isDark ? "#444c48" : "#d1d5db",


            } as React.CSSProperties;
          } else {
            // White rows get no rounding, just background
            rowStyle = {
              ...rowStyle,
              backgroundColor: theme.colors.background,
            } as React.CSSProperties;
          }
        }

        return (
          <div key={index} style={{ ...rowStyle }}>
            {render(child)}
          </div>
        );
      })}
      {batchSize && batchSize > 1 && data.length > batchSize ? renderButtons() : <div />}
    </div>

  );
};
