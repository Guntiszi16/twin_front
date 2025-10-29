import { useMemo } from "react";

export const Row = ({
  component,
  render,
}: {
  component: any;
  render: (c: any) => any;
}) => {
  const backgroundColor = component?.backgroundColor;
  const justifyContent = component?.justifyContent;
  const childrenFlex: Array<number> = component?.children_flex || [];
  const childrenFlexWrap: Array<number> = component?.children_wrap;
  const totalFlex = useMemo(
    () => childrenFlex.reduce((acc, curr) => acc + curr, 0),
    []
  );
  const uiArgs = component.ui_args?.web ?? {};

  const getFlexWidth = (index: number) => {
    return `${(childrenFlex[index] / totalFlex) * 100}%`;
  };
  if (!component) {
     return null;
  }


  const renderRow = ()=>{
     return component?.children.map((child: any, index: number) => (
        <div
          data-testid={`child-${index}`}
          className={`${
            Array.isArray(childrenFlex) &&
            childrenFlex.length === 0 &&
            justifyContent === "none"
              ? "w-full"
              : ""
          }`}
          key={`div-${index}`}
          style={!childrenFlexWrap ? (
            totalFlex > 0
              ? { width: getFlexWidth(index)}
              :
              (justifyContent === 'none' || component?.children_flex?.[index]) ? {
                  // Flex only set if children_flex or justifyContent === 'none' otherwise will set as wrap
                    flex:
                      justifyContent === 'none'
                        ? 1
                        : component?.children_flex?.[index] ?? 1,
 
 
                  }:{
                    // flex:1,
                   }):
                 ({ 
               width:childrenFlexWrap[index]*100 +'%',
               justifyContent, 
            })
          }
        >
          {render(child)}
        </div>
      ))
  }


  return (
    <div
      key={component.comp_id} 
      style={{
        display: "flex",
        flexDirection: "row",
        ...uiArgs,
        backgroundColor: backgroundColor || "transparent",
        justifyContent: justifyContent,
        wordBreak: "break-all",
        alignItems: "baseline",
        marginTop: "4px",
        marginBottom: "4px",
        flexWrap: childrenFlexWrap ? 'wrap' : 'nowrap',
      }}
    >
      {renderRow()}
    </div>
  );
};
