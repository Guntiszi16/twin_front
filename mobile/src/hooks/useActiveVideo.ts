import { useEffect } from "react";
import { useAppDispatch } from "../app/store";
import { normalizeDropboxUrl } from "../utility/video";
import { setActiveVideoId } from "../features/message/messageSlice";
 
export const useActiveVideo = (component: any, setUrl?: (url: string) => void) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (component) {
      if (setUrl) {
        setUrl(normalizeDropboxUrl(component?.video_url));
      }
      dispatch(setActiveVideoId(component.comp_id));
    }
    return () => {
      dispatch(setActiveVideoId(undefined));
    };
  }, [component]);
};
