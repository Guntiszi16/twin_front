import { IconOutline } from '@ant-design/icons-react-native';
import {
  Icon as AntIcons,
  Button,
  Flex,
  Form,
  Icon,
  Toast,
} from '@ant-design/react-native';
import { ComponentTypes} from '@twin-shared';
import { randomId } from '@twin-shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Alert, Image, Platform, Pressable, View } from 'react-native';
import { launchCamera } from 'react-native-image-picker';
import { DeleteSvg } from '../../assets/svg/delete';
import { ThemeContext } from '../../providers';
import { AppText } from '../AppText';
import useStyles from './styleSheet';
import { UploadImageView } from './UploadImageView/';

interface CaptureUploadInputProps {
  data: any;
  component: any;
  args: any;
  onChange: (component: any, value: any) => void;
  withoutForm?: boolean;

}
 
export const CaptureUploadInput = (props: CaptureUploadInputProps) => {
  const { theme } = useContext(ThemeContext);
  const styles = useStyles(theme);
  const { data, component, onChange, args, withoutForm, ...rest } = props;
  const backgroundColor = component?.backgroundColor || theme.colors.primary;
  const showDeleteIcon = useMemo(() => {
    if (args?.showUploadList?.showRemoveIcon === undefined) return true;
    return args?.showUploadList?.showRemoveIcon;
  }, [args]);
  const [uploadViewVisible, setUploadViewVisible] = useState(false);

  const options = {
    title: 'Take picture',
    quality: 0.7,
    rotation: 0,
    maxHeight: 800,
    maxWidth: 800,
    mediaType: 'photo',
    includeBase64: true,
    saveToPhotos: true,
  };

  useEffect(() => {
    console.log('component' + JSON.stringify(component));
  }, [component]);

  const prepareFiles = (existingFiles: any) => {
    return Array.isArray(existingFiles) ? [...existingFiles] : [];
  };

  const responseHandler = (response: any) => {
    if (response.didCancel) {
    } else if (response.errorCode) {
    } else if (response.customButton) {
    } else {
      const image = response.assets[0].base64;
      const uri = response.assets[0].uri;
      const capturedImageData = response.assets[0]; // Store the captured image data
      sumbitImage(capturedImageData);
    }
  };

  const base64ToArrayBuffer = (base64: string) => {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
  };

  const sumbitImage = async (imageData: any) => {
    try {
      const files = prepareFiles(data[component.comp_id]);

      if (!imageData) throw new Error('No image data available.');
      if (files.findIndex(a => a.metadata?.thumburl === imageData.fileName) === -1) {
        const base64Data = imageData.base64; // The base64 data from the image
        const arrayBuffer = base64ToArrayBuffer(base64Data);
        let uri = imageData.uri;
        // If uri is a base64 string, set it to undefined or a placeholder
        if (uri && uri.startsWith('data:image')) {
          uri = undefined; // or set to a placeholder string
        }
        files.push({
          content: arrayBuffer,
          metadata: {
            name: imageData.fileName,
            type: imageData.type,
            size: imageData.fileSize,
            uid: randomId(),
            success: true,
            thumburl: uri,
          },
        });
      }
      onChange(component, files);

    } catch (e) {
      Alert.alert('Error', (e as any).message || 'Unknown error');
    }
  };
 
  const renderBigImageView = (file:any,isSingle:boolean) => {
    let imageSource;
    if (file?.metadata?.thumburl) {
      imageSource = { uri: file.metadata.thumburl };
    } else if (file?.content) {
      // You may want to check the file type from metadata, default to png if not available
      const type = file.metadata?.type || 'image/png';
      imageSource = { uri: `data:${type};base64,${file.content}` };
    } else {
      imageSource = undefined;
    }
    return <View
      key={`img-${file?.metadata?.thumburl}`}
      style={{width: isSingle ? '100%' : '50%', height: isSingle ? 200 : 100, padding: 2 }}
      >
      <View   style={isSingle ? styles.singleImage : styles.gridImage}  >
        <Image
          style={styles.fileImgImage}
          source={imageSource}
          accessibilityLabel={file?.metadata?.name}
          testID={file?.metadata?.name}
          resizeMode='contain'
        />

        {showDeleteIcon && (
          <Pressable
            onPress={() => {
              const files = [...(data[component.comp_id] ?? [])];
              const _files = files.filter(
                a => a.metadata.uid !== file.metadata.uid,
              );
              onChange(component, _files);
            }}
            style={{ position: 'absolute', right: 5, top: 5, width: 40, height: 40, backgroundColor: 'rgba(0,0,0,0.8)', borderRadius: 20, justifyContent: 'center', alignItems: 'center' }}
          >
            <DeleteSvg width="20px" height={'20px'} fill={'white'} />
          </Pressable>
        )}
      </View>
    </View>
  }

  const uploadFilePreview = () => {
    const isSingle = (data[component.comp_id] ?? []).length === 1;
    return (data[component.comp_id] && (Array.isArray(data[component.comp_id]) ? data[component.comp_id] : []).length > 0) && <View
      style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        overflow:'hidden',
        flex:1
      }}
    >
      {(Array.isArray(data[component.comp_id]) ? data[component.comp_id] : []).map((file: any, index: number) => {
        let previewUri = file.uri;
        if (!previewUri && file.content && file.metadata?.type) {
          previewUri = `data:${file.metadata.type};base64,${file.content}`;
        }
       return renderBigImageView(file,isSingle); 
      })}
    </View>

  }

  const renderCameraButton = () => { 
    return (
      <View>
        {/* {component?.comp_type?.includes(ComponentTypes.TakePictureButton) && */}
        <Button
          style={{ ...styles.btn, backgroundColor }}
          onPress={async () => {
            try {
              launchCamera(options, responseHandler);
            } catch (e) { }
          }}
          testID="Take a picture"
          {...rest}>

          <IconOutline name="camera" size={30} color={'white'} />
        </Button>
        {/* } */}
      </View>
    );
  };

  const renderFileUpload = () => {
    return (
      <View>
         <Button
          style={{ ...styles.btn, backgroundColor , marginLeft:'3px'}}
          onPress={async () => {
            try {
              setUploadViewVisible(true);
            } catch (e) { }
          }}
          testID="Take a picture"
          {...rest}>
          <IconOutline name="upload" size={30} color={'white'} />
        </Button>
       </View>
    );
  };



  const renderCamerUploadButton = () => {
    const files = prepareFiles(data[component.comp_id]);
    const canAddImage = component?.max_images ? files.length < component?.max_images : true;
    const max_images = component?.max_images || 100;


    return (<View>
      {uploadFilePreview()}
      {uploadViewVisible && canAddImage ?
        <UploadImageView
          {...{ component, data, args: rest, onChange }}
          max_images={max_images - files.length}
          onDismiss={() => setUploadViewVisible(false)}
        />
        : canAddImage && <View style={{
          marginVertical: 5,
          paddingVertical: 10,
          backgroundColor: theme?.isDark ? '#1e293b' : 'lightgrey',
          // backgroundColor: 'lightgrey',
          flex: 1,
          borderRadius: 10,
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          {renderCameraButton()}
          {renderFileUpload()}
        </View>}
    </View>)
  }

  const showToast = (message: string) => {
    Toast.info({
      content: message,
      duration: 3,
      stackable: true,
    });
  };


  return (<View >
    {!withoutForm ? <Form.Item
      key={component.comp_id}
      name={component.comp_id}
      styles={{}}
      validateStatus={undefined}
      help={undefined}
      style={[styles.bg_transparent, { borderBottomWidth: 0 }]}
      // noStyle={true}
      rules={[
        {
          required: component.validation_rules?.required,
          message: `This field is required.`,
        },
      ]}>
      <Flex direction="column" key={component.comp_id} align="start">
        <Flex
          direction="row"
          key={component.comp_id}
          align="center"
          justify="start">
          {component.label_icon && (
            <Flex.Item
              style={{ flex: 0, marginRight: 8 }}
              onPress={() =>
                component.label ? showToast(component.label) : null
              }>
              {Platform.OS === 'ios' ? (
                <AntIcons
                  color={'grey'}
                  name={component.label_icon || 'info-circle'}
                />
              ) : (
                <Icon color={'grey'} name={component.label_icon || 'info'} />
              )}
            </Flex.Item>
          )}
          {component.label && (
            <Flex.Item style={{ marginRight: 8, maxWidth: '40%' }}>
              <Flex.Item
                style={{ flex: 0 }}
                onPress={() =>
                  component.label ? showToast(component.label) : null
                }>
                <AppText>{component.label}</AppText>
              </Flex.Item>
            </Flex.Item>
          )}
          <Flex.Item style={{ flex: 1 }}>{renderCamerUploadButton()}</Flex.Item>
        </Flex>
      </Flex>
    </Form.Item> : renderCamerUploadButton()}
  </View>
  );
};


