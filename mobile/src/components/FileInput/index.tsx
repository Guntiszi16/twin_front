import {IconOutline} from '@ant-design/icons-react-native';
import React, {useContext, useMemo} from 'react';
import RNFetchBlob from 'rn-fetch-blob';
import DocumentPicker from 'react-native-document-picker';
import { TouchableOpacity, Alert, Image, Platform, Pressable, Text, View } from 'react-native';
import { AppText } from '../AppText';
import useStyles from './styleSheet';
import {DeleteSvg} from '../../assets/svg/delete';
import {randomId} from '@twin-shared';
import {ThemeContext} from '../../providers';
import {launchImageLibrary} from 'react-native-image-picker';
import Video from 'react-native-video';
import Clipboard from '@react-native-clipboard/clipboard';
import { SafeImage } from './SafeImage';

interface FileInputProps {
  data: any;
  component: any;
  args: any;
  onChange: (component: any, value: any) => void;
}

interface FileTypeConfig {
  useImagePicker: boolean;
  mediaType?: 'photo' | 'video' | 'mixed';
  types?: string[];
}

export const FileInput = (props: FileInputProps) => {
  const {theme} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const {data, component, onChange, args, ...rest} = props;
  const textColor = component?.textColor || theme.colors.textPrimary;
  const backgroundColor = component?.backgroundColor || theme.colors.primary;
  const fillColor = 'gray';
  const showDeleteIcon = useMemo(() => {
    if (args?.showUploadList?.showRemoveIcon === undefined) return true;
    return args?.showUploadList?.showRemoveIcon;
  }, [args]);

  const base64ToArrayBuffer = (base64: string) => {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
  };

  const getFileTypes = (): FileTypeConfig => {
    if (!component?.file_types) return { useImagePicker: false, types: [DocumentPicker.types.allFiles] };

    const fileTypes = Array.isArray(component?.file_types)
      ? component.file_types
      : [component.file_types];

    const hasImageOrVideo = fileTypes.some((type: string) =>
      type.includes('image') || type.includes('video')
    );

    if (hasImageOrVideo) {
      const hasImage = fileTypes.some((type: string) => type.includes('image'));
      const hasVideo = fileTypes.some((type: string) => type.includes('video'));
      return {
        useImagePicker: true,
        mediaType: hasImage && hasVideo ? 'mixed' : hasVideo ? 'video' : 'photo',
      };
    }

    const documentTypes = fileTypes.map((type: string) => {
      if (type.includes('image')) return DocumentPicker.types.images;
      if (type.includes('video')) return DocumentPicker.types.video;
      if (type.includes('audio')) return DocumentPicker.types.audio;
      if (type.includes('csv')) return DocumentPicker.types.csv;
      if (type.includes('docx')) return DocumentPicker.types.docx;
      if (type.includes('doc')) return DocumentPicker.types.doc;
      if (type.includes('json')) return DocumentPicker.types.json;
      if (type.includes('pdf')) return DocumentPicker.types.pdf;
      if (type.includes('plainText')) return DocumentPicker.types.plainText;
      if (type.includes('pptx')) return DocumentPicker.types.pptx;
      if (type.includes('ppt')) return DocumentPicker.types.ppt;
      if (type.includes('xlsx')) return DocumentPicker.types.xlsx;
      if (type.includes('xls')) return DocumentPicker.types.xls;
      if (type.includes('zip')) return DocumentPicker.types.zip;
      return DocumentPicker.types.allFiles;
    });

    return {
      useImagePicker: false,
      types: documentTypes
    };
  };

  const handleFilePick = async () => {
    try {
      const fileTypeConfig = getFileTypes();
  
      if (fileTypeConfig.useImagePicker) {
        const result = await launchImageLibrary({
          mediaType: fileTypeConfig.mediaType || 'photo',
          quality: 0.7,
          includeBase64: true,
        });
  
        if (result.didCancel) return;
  
        const files = prepareFiles(data[component.comp_id]);
  
        for (const asset of result.assets || []) {
          if (!asset.uri) continue;
  
          const fileData = await processFile(asset.uri, asset.fileName, asset.type, asset.fileSize);
          if (fileData) files.push(fileData);
        }
  
        onChange(component, files);
      } else {
        const results = await DocumentPicker.pick({
          type: fileTypeConfig.types || [DocumentPicker.types.allFiles],
          allowMultiSelection: true,
          copyTo:'cachesDirectory',
          mode:'import'
        });
  
        const files = prepareFiles(data[component.comp_id]);
  
        for (const result of results) {
          if (!result.uri) continue;
  
          const fileData = await processFile(result.fileCopyUri || result.uri, result.name ?? undefined, result.type ?? undefined, result.size ?? undefined);
          if (fileData) files.push(fileData);
        }
  
        onChange(component, files);
      }
    } catch (err) {
      handleFilePickError(err);
    }
  };
  
  const prepareFiles = (existingFiles: any) => {
    return Array.isArray(existingFiles) ? [...existingFiles] : [];
  };
  
  const processFile = async (uri: string, name?: string, type?: string, size?: number) => {
    try {
      // Decode the file URI to handle double-encoded characters
      let decodedUri = decodeURIComponent(uri);
  
      // For iOS, remove the 'file://' prefix
      if (Platform.OS === 'ios') {
        decodedUri = decodedUri.replace('file://', '');
      }
  
      // Check if the file exists
      if (!(await RNFetchBlob.fs.exists(decodedUri))) {
        console.error(`File not found: ${decodedUri}`);
        return null;
      }
  
      // Read the file as base64
      const base64Data = await RNFetchBlob.fs.readFile(decodedUri, 'base64');
  
      return {
        content: base64Data,
        metadata: {
          name: name || 'file',
          type,
          size,
          uid: randomId(),
          success: true,
        },
      };
    } catch (err) {
      console.error(`Error processing file: ${uri}`, err);
      return null;
    }
  };
  
  const handleFilePickError = (err: any) => {
    if (!DocumentPicker.isCancel(err)) {
      console.error('error in FileInput', err);
      onChange(component, {
        content: null,
        metadata: {
          success: false,
          error: err instanceof Error ? err.message : 'Unknown error occurred',
        },
      });
    }
  };


  const handlePaste = async () => {
    try {

      const clipboardContent = await Clipboard.getImage();

      if (clipboardContent) {
        Alert.alert(
          'Paste Options',
          'Clipboard has an image. Do you want to paste it?',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Paste Image', onPress: () => {

                let mimeType = 'image/png'; // Default
                let base64Data = clipboardContent;

                if (clipboardContent.startsWith('data:image')) {
                  const matches = clipboardContent.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,([\s\S]*)$/);
                  if (matches && matches.length === 3) {
                    mimeType = matches[1];
                    base64Data = matches[2].replace(/\s/g, ''); // Remove any whitespace/newlines
                  } else {
                    throw new Error('Invalid base64 image format: ' + clipboardContent);
                  }
                }

                if (!base64Data) {
                  throw new Error('No image data found in clipboard');
                }

                const extension = mimeType.split('/')[1] || 'jpg';

                const files = [{
                  

                  content: base64Data,
                  metadata: {
                    name: `pasted_image.${extension}`,
                    type: mimeType,
                    size: base64Data.length,
                    uid: randomId(),
                    success: true,
                  },
                }];

                // Merge with existing files if needed
                const existingFiles = prepareFiles(data[component.comp_id]);
                onChange(component, [...existingFiles, ...files]);
              }
            },
          ]
        );
      } 

    } catch (error) {
      console.error('Error pasting image:', error);
    }
  };

  const  renderFileInputView=()=>{
    return (
      <View style={styles.containerView}>
        <View style={[
          styles.dropZone,
          {
            backgroundColor: theme?.isDark ? '#1e293b' : 'white',
            borderColor: theme.colors.textPrimary,
          },
        ]}>
          <TouchableOpacity
            style={{ backgroundColor: 'rgba(0,0,0,0.05)', borderRadius: 10, paddingHorizontal: 5, paddingVertical: 12 }}
            activeOpacity={0.8}
            onPress={handleFilePick}
            onLongPress={() => {
              if (Platform.OS === 'ios') {
                const fileTypes = Array.isArray(component?.file_types)
                  ? component.file_types
                  : [component.file_types];

                const hasImage = fileTypes && fileTypes.some((type: string) => type?.includes('image'));
                if (!component?.file_types || hasImage) {
                  handlePaste()
                }
              }
            }}
       
      >
            <View style={styles.innerContent}>

              <View style={{ ...styles.iconContainer, backgroundColor }} >
                <IconOutline name="upload" size={30} color={'#fff'} />
              </View>
              <Text
                style={[
                  styles.title,
                  { color: theme?.colors?.primary ?? '#2563eb' },
                ]}
              >
                Upload your files
              </Text>

              {Platform.OS === 'ios' && <Text style={{ ...styles.textMid, color: theme.colors.textPrimary }}>Press and hold to paste file</Text>}
            </View>
          </TouchableOpacity>
 

      {(Array.isArray(data[component.comp_id]) ? data[component.comp_id] : []).map((file: any, index: number) => {

        let previewUri = file.uri;
        if (!previewUri && file.content && file.metadata?.type) {
          previewUri = `data:${file.metadata.type};base64,${file.content}`;
        }

        return (
        <React.Fragment key={file.metadata?.uid || `file-${index}`}>
          {file.metadata?.success && (
            <View style={[styles.fileList, {backgroundColor: theme.colors.background }]}>
              {file.metadata?.type?.includes('video') ? (
                <View style={[styles.fileImg, { backgroundColor: '#f0f0f0', overflow: 'hidden' }]}>
                  <Video
                    source={{ uri: previewUri }}
                    style={styles.fileImg}
                    paused={true}
                    resizeMode="cover"
                  />
                  <View style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: 'rgba(0,0,0,0.3)'
                  }}>
                    <IconOutline name="play-circle" size={30} color="white" />
                  </View>
                </View>
              ) : (
                <SafeImage 
                   uri={previewUri}
                /> 
              )}
              <AppText
                numberOfLines={1}
                ellipsizeMode="tail"
                style={{
                  color: textColor,
                  ...styles.fileNmae,
                  flexShrink: 1,
                  flexGrow: 0,
                  flexBasis: 'auto'
                }}>
                {file.metadata?.name.length > 26
                  ? `${file.metadata?.name.substring(0, 25)}}...`
                  : `${file.metadata?.name}`}
              </AppText>
              {showDeleteIcon && (
                <Pressable
                  style={styles.deleteIcomContainer}
                  onPress={() => {
                    const files = [...(data[component.comp_id] ?? [])];
                    const _files = files.filter(
                      a => a.metadata.uid !== file.metadata.uid,
                    );
                    onChange(component, _files);
                  }}>
                  <DeleteSvg width="20px" height={'20px'} fill={theme.colors.textPrimary} />
                </Pressable>
              )}
            </View>
          )}

          {file.metadata?.error && (
            <AppText
              key={`img-error-${index}`}
              style={{
                color: theme.colors.error,
                ...styles.errorMessage,
              }}>
              {file.metadata?.error}
            </AppText>
          )}
        </React.Fragment>
      )})}
        </View>
    </View>
    )
  }
  return (
    <View>
      {renderFileInputView()}
    </View>
  );
};