import React, { useContext, useEffect } from 'react';
import AutoHeightWebView from 'react-native-autoheight-webview';
import styles from './styleSheet';
import { ThemeContext } from '../../providers';

interface HtmlViewProps {
  htmlContent: any;
  viewId: any;
}

export const HtmlView = (props: HtmlViewProps) => {
  const {viewId } = props;
  const {theme, fontScale} = useContext(ThemeContext);
  const isDarkTheme = theme.isDark; 
  const [htmlData, setHtmlData] = React.useState<any>(props.htmlContent);


  useEffect(() => {
    if (isDarkTheme) {
      let html1 = replaceAllColorsInHTMLString(props.htmlContent, "#fff");
      setHtmlData(String(html1));
    } else {
      setHtmlData(String(props.htmlContent.replace('<body>', `<body style="font-size: ${12 * fontScale}px">`)));
    }
  }, [isDarkTheme]); 

  const replaceAllColorsInHTMLString = (html:any, newColor:string) => {
    const colorRegex = /color:\s*[^;]+;/g;
    const bgColorRegex = /background-color:\s*[^;]+;/g;

    html = html.replace(colorRegex, `color: ${newColor};`);
    html = html.replace('<body>', `<body style="color: ${newColor}; font-size: ${12 * fontScale}px">`);
    html = html.replace(bgColorRegex, `background-color: ${newColor};`);
    return html;
  };

 
  return (<AutoHeightWebView
      key={viewId} 
      originWhitelist={['*']}
      source={{html: htmlData}}
      nestedScrollEnabled={false}
      scrollEnabled={false}
      style={styles.webViewStyle}
    /> 
  );
};
