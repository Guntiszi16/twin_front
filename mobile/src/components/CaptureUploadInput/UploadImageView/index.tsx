import { IconOutline } from '@ant-design/icons-react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import { randomId } from '@twin-shared';
import React, { useContext } from 'react';
import { Alert, Platform, Pressable, Text, TouchableOpacity, View } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import RNFetchBlob from 'rn-fetch-blob';
import { ThemeContext } from '../../../providers';
import useStyles from './styleSheet';

interface UploadImageViewProps {
  data: any;
  component: any;
  args: any;
  max_images?: number;
  onChange: (component: any, value: any) => void;
  onDismiss: () => void;
}
 
export const UploadImageView = (props: UploadImageViewProps) => {
  const { theme } = useContext(ThemeContext);
  const styles = useStyles(theme);
  const { data, component, onChange, onDismiss, max_images,args, ...rest } = props;
  
  const handleFilePick = async () => {
    try { 
         const result = await launchImageLibrary({
          mediaType:  'photo',
          quality: 0.7,
          includeBase64: true,
          selectionLimit: max_images || 0,  
        });

         let results= result.assets || [];
        if (results?.length > (max_images || 0) && (max_images || 0) > 0) {
          Alert.alert(`You can only select up to ${max_images} photos`);
          results = results.slice(0, max_images);
        }
        if (result.didCancel) return; 
        const files = prepareFiles(data[component.comp_id]); 
        for (const asset of results) {
          if (!asset.uri) continue; 
          const fileData = await processFile(asset.uri, asset.fileName, asset.type, asset.fileSize);
          if (fileData) files.push(fileData);
        } 
        onChange(component, files);
        onDismiss(); 
    } catch (err) {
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
  
  const handlePaste = async () => {
    try { 
      const clipboardContent = await Clipboard.getImage(); 
       const existingFiles = prepareFiles(data[component.comp_id]);      
  
      if (clipboardContent && existingFiles?.length < (max_images || 0) && (max_images || 0) > 0) {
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
                onChange(component, [...existingFiles, ...files]);
                onDismiss();

              }
            },
          ]
        );
      }

    } catch (error) {
      console.error('Error pasting image:', error);
    }
  };

  const renderUploadImageViewView = () => {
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
              <View style={{ ...styles.iconContainer }} >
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

        </View>

        <Pressable
          onPress={() => {
            onDismiss();
          }}
          style={{
            position: 'absolute', right: 0, top: 0,
            margin: 5,
            backgroundColor: 'rgba(200,200,200,0.9)',
            borderRadius: 10,
            width: 30, height: 30, justifyContent: 'center', alignItems: 'center'
          }}> 
          <IconOutline name="close" size={20} color={'#000'} />
        </Pressable>
      </View>
    )
  }
  return (
    <View>
      {renderUploadImageViewView()}
    </View>
  );
};