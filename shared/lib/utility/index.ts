import { Browser, ComponentTypes, OS } from "../enums";

export const randomId = () => Math.random().toString(36).substring(2, 9);

export const getOS = (): OS | null => {
  const userAgent = window.navigator.userAgent,
    platform =
      window.navigator?.userAgent?.platform || window.navigator.platform,
    macosPlatforms = ["macOS", "Macintosh", "MacIntel", "MacPPC", "Mac68K"],
    windowsPlatforms = ["Win32", "Win64", "Windows", "WinCE"],
    iosPlatforms = ["iPhone", "iPad", "iPod"];

  if (macosPlatforms.indexOf(platform) !== -1) {
    return OS.MacOS;
  } else if (iosPlatforms.indexOf(platform) !== -1) {
    return OS.IOS;
  } else if (windowsPlatforms.indexOf(platform) !== -1) {
    return OS.Windows;
  } else if (/Android/.test(userAgent)) {
    return OS.Android;
  } else if (/Linux/.test(platform)) {
    return OS.Linux;
  } else {
    return null;
  }
};

export const getBrowser = (): Browser | null => {
  // Opera 8.0+
  if (
    (!!window.opr && !!opr.addons) ||
    !!window.opera ||
    navigator.userAgent.indexOf(" OPR/") >= 0
  ) {
    return Browser.Opera;
  }

  // Firefox 1.0+
  else if (typeof InstallTrigger !== "undefined") {
    return Browser.Firefox;
  }

  // Safari 3.0+ "[object HTMLElementConstructor]"
  else if (
    /constructor/i.test(window.HTMLElement) ||
    (function (p) {
      return p.toString() === "[object SafariRemoteNotification]";
    })(
      !window["safari"] ||
        (typeof safari !== "undefined" && window["safari"].pushNotification)
    )
  ) {
    return Browser.Safari;
  }

  // Edge 20+
  else if (
    !(/*@cc_on!@*/ (false || !!document.documentMode)) &&
    !!window.StyleMedia
  ) {
    return Browser.Edge;
  }

  // Internet Explorer 6-11
  else if (/*@cc_on!@*/ false || !!document.documentMode) {
    return Browser.IE;
  }

  // Edge (based on chromium) detection
  else if (
    !!window.chrome &&
    (!!window.chrome.webstore || !!window.chrome.runtime) &&
    navigator.userAgent.indexOf("Edg") != -1
  ) {
    return Browser.EdgeChromium;
  }

  // Chrome 1 - 79
  else if (
    !!window.chrome &&
    (!!window.chrome.webstore || !!window.chrome.runtime)
  ) {
    return Browser.Chrome;
  }

  // Blink engine detection
  else if (
    ((!!window.chrome &&
      (!!window.chrome.webstore || !!window.chrome.runtime)) ||
      (!!window.opr && !!opr.addons) ||
      !!window.opera ||
      navigator.userAgent.indexOf(" OPR/") >= 0) &&
    !!window.CSS
  ) {
    return Browser.Blink;
  } else {
    return null;
  }
};

export const filterInputs: any = (component: any, parent: any = null) => {
  const type = component.comp_type;

  if (type === "wrapper:input_with_addons") {
    return [
      ...filterInputs(component.children[0], component),
      ...(component.before ? filterInputs(component.before, component) : []),
      ...(component.after ? filterInputs(component.after, component) : []),
    ];
  }

  if (type?.startsWith("wrapper:") && Array.isArray(component.children)) {
    return component.children.flatMap((child: any) =>
      filterInputs(child, component)
    );
  }

  if (type?.startsWith("input:")) {
    return [
      {
        ...component,
        parentTitle: parent?.title,
      },
    ];
  }

  return [];
};

export const hexToRgba = (hex: string, alpha: number) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);

  if (alpha !== null && alpha !== undefined)
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

export const to60 = Array.from({ length: 60 }, (_, i) => ({
  label: i.toString().padStart(2, "0"),
  value: i.toString().padStart(2, "0"),
}));

export const to60With60 = Array.from({ length: 60 }, (_, i) => ({
  label: i.toString().padStart(2, "0"),
  value: i.toString().padStart(2, "0"),
  children: to60,
}));

export const hoursMinutes = Array.from({ length: 24 }, (_, i) => ({
  label: i.toString().padStart(2, "0"),
  value: i.toString().padStart(2, "0"),
  children: to60,
}));

export const hoursMinutesSeconds = Array.from({ length: 24 }, (_, i) => ({
  label: i.toString().padStart(2, "0"),
  value: i.toString().padStart(2, "0"),
  children: to60With60,
}));

export const removeTimezoneOffset = (value: string) => {
  if (!value) return value; // If value is null or undefined, return as is
  if (value && value.length > 0) {
    // Check if the value contains a '+' or '-' sign for potential timezone
    if (!value.includes("+") && !value?.includes("-")) {
      return value; // Return the original string if it doesn't contain timezone indicator
    }
    const offsetPattern = /[+-]\d{2}:\d{2}$/; // Regex to match timezone string (+hh:mm or -hh:mm)
    if (offsetPattern.test(value)) {
      // Check if timezone is present, then remove it
      return value.replace(offsetPattern, "").trim(); // Remove timezone and any extra spaces
    }
    if (value) {
      return value.toString().trim(); // If no timezone is present, return the value unchanged
    }
  }

  return value;
};

export const getTimezoneOffset = () => {
  const date = new Date();
  const timezoneOffset = date.getTimezoneOffset(); // in minutes
  const hours = Math.floor(Math.abs(timezoneOffset) / 60);
  const minutes = Math.abs(timezoneOffset) % 60;
  const sign = timezoneOffset > 0 ? "-" : "+";

  // Pad hours and minutes with leading zeros
  const formattedHours = String(hours).padStart(2, "0");
  const formattedMinutes = String(minutes).padStart(2, "0");

  return `${sign}${formattedHours}:${formattedMinutes}`;
};

export const debounce = (fn: Function, ms = 300) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  return function (this: any, ...args: any[]) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), ms);
  };
};

export const getSvgIcon = async (module: string, icon_name: string) => {
  try {
    if (module === "ai") {
      const icons = await import(`react-icons/ai`);
      return icons[icon_name];
    } else if (module === "bs") {
      const icons = await import(`react-icons/bs`);
      return icons[icon_name];
    } else if (module === "bi") {
      const icons = await import(`react-icons/bi`);
      return icons[icon_name];
    } else if (module === "ci") {
      const icons = await import(`react-icons/ci`);
      return icons[icon_name];
    } else if (module === "cg") {
      const icons = await import(`react-icons/cg`);
      return icons[icon_name];
    } else if (module === "di") {
      const icons = await import(`react-icons/di`);
      return icons[icon_name];
    } else if (module === "fi") {
      const icons = await import(`react-icons/fi`);
      return icons[icon_name];
    } else if (module === "fc") {
      const icons = await import(`react-icons/fc`);
      return icons[icon_name];
    } else if (module === "fa") {
      const icons = await import(`react-icons/fa`);
      return icons[icon_name];
    } else if (module === "fa6") {
      const icons = await import(`react-icons/fa6`);
      return icons[icon_name];
    } else if (module === "gi") {
      const icons = await import(`react-icons/gi`);
      return icons[icon_name];
    } else if (module === "go") {
      const icons = await import(`react-icons/go`);
      return icons[icon_name];
    } else if (module === "gr") {
      const icons = await import(`react-icons/gr`);
      return icons[icon_name];
    } else if (module === "hi") {
      const icons = await import(`react-icons/hi`);
      return icons[icon_name];
    } else if (module === "hi2") {
      const icons = await import(`react-icons/hi2`);
      return icons[icon_name];
    } else if (module === "im") {
      const icons = await import(`react-icons/im`);
      return icons[icon_name];
    } else if (module === "lia") {
      const icons = await import(`react-icons/lia`);
      return icons[icon_name];
    } else if (module === "io") {
      const icons = await import(`react-icons/io`);
      return icons[icon_name];
    } else if (module === "io5") {
      const icons = await import(`react-icons/io5`);
      return icons[icon_name];
    } else if (module === "lu") {
      const icons = await import(`react-icons/lu`);
      return icons[icon_name];
    } else if (module === "md") {
      const icons = await import(`react-icons/md`);
      return icons[icon_name];
    } else if (module === "pi") {
      const icons = await import(`react-icons/pi`);
      return icons[icon_name];
    } else if (module === "rx") {
      const icons = await import(`react-icons/rx`);
      return icons[icon_name];
    } else if (module === "ri") {
      const icons = await import(`react-icons/ri`);
      return icons[icon_name];
    } else if (module === "si") {
      const icons = await import(`react-icons/si`);
      return icons[icon_name];
    } else if (module === "sl") {
      const icons = await import(`react-icons/sl`);
      return icons[icon_name];
    } else if (module === "tb") {
      const icons = await import(`react-icons/tb`);
      return icons[icon_name];
    } else if (module === "tfi") {
      const icons = await import(`react-icons/tfi`);
      return icons[icon_name];
    } else if (module === "ti") {
      const icons = await import(`react-icons/ti`);
      return icons[icon_name];
    } else if (module === "vsc") {
      const icons = await import(`react-icons/vsc`);
      return icons[icon_name];
    } else if (module === "wi") {
      const icons = await import(`react-icons/wi`);
      return icons[icon_name];
    }
  } catch (err) {
    console.log(err);
  }
};


export const containsActionOrSubmitComponent = (node: any): boolean => {
  if (!node) return false;

  const { comp_type: type, submit_on_change: submitOnChange, children } = node;

  // Match on relevant substrings instead of ComponentTypes enum
  if (
    (typeof type === "string" &&
      (type === ComponentTypes.ActionButton || type === ComponentTypes.SubmitButton)) ||
    submitOnChange === true
  ) {
    return true;
  }
  // Recursively check children
  if (Array.isArray(children)) {
    return children.some(containsActionOrSubmitComponent);
  }
  return false;
}