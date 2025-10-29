import { useContext, useState } from "react";
import { Collapse } from "react-collapse";
import { AntdIcon } from "../AntdIcon";
import { ThemeContext } from "../../providers";
import { defaultFontSize } from "../../utility";

export const Dropdown = ({
  component,
  render,
}: {
  component: any;
  render: (any) => any;
}) => {
  const {theme, fontScale} = useContext(ThemeContext);
  const header = component.header;
  const content = component.content;
  if (!header || !content) return <></>;
  const [expanded, setExpanded] = useState(component.default_expanded || false);
  const uiArgs = component.ui_args?.web ?? {}; 

  return (
    <div
      style={{
        ...uiArgs,
        paddingBottom:0,
        paddingTop:0,
        marginTop:0
      }}
      className="flex justify-between"
    >
       <div className="text-gray-600" >
        <div onClick={() => setExpanded(!expanded)} className="cursor-pointer" >  
           <AntdIcon
            type={expanded ? `CaretDownFilled` : `CaretRightFilled`} 
            className={`text-xs !text-black `}  
          />  
        </div>
      </div>
      <div className="flex-grow" >
        {/* {render(header)} */}
        <div style={{padding:0, margin:0,paddingTop:0,paddingBottom:0,marginTop:0,marginBottom:0,}}
          onClick={() => setExpanded(!expanded)}
        >
          {render(header)}
        </div>
        <Collapse isOpened={expanded}>
          <div style={{padding:0, margin:0,paddingTop:0,paddingBottom:0,marginTop:0,marginBottom:0,paddingRight:'3px',}}
          >
            {render(content)}
          </div>
        </Collapse>
      </div>
    </div>
  );
};
