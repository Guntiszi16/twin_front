import {IconOutline} from '@ant-design/icons-react-native';
import {
  Icon as AntIcons,
  Button,
  Flex,
  Form,
  Toast,
} from '@ant-design/react-native';
import React, {useContext, useMemo, useState} from 'react';
import {Alert, Image, Platform, Pressable, View} from 'react-native';
import {launchCamera} from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {DeleteSvg} from '../../assets/svg/delete';
import {ThemeContext} from '../../providers';
import {AppText} from '../AppText';
import useStyles from './styleSheet';

interface TakePhotoInputProps {
  data: any;
  component: any;
  args?: any;
  onChange: (component: any, value: any) => void;
  withoutForm?: boolean;
}

export const TakePhotoInput = (props: TakePhotoInputProps) => {
  const {theme} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const {data, component, onChange, args, withoutForm,...rest} = props;
  const textColor = component?.textColor || theme.colors.textPrimary;
  const backgroundColor = component?.backgroundColor || theme.colors.primary;
  const fillColor = 'gray';
  const [imageUri, setImageUri] = useState(data[component.comp_id]);
  const [imageData, setImageData] = useState(null);
  const [uploadDone, setUploadDone] = useState(false);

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

  const responseHandler = (response: any) => {
    if (response.didCancel) {
    } else if (response.errorCode) {
    } else if (response.customButton) {
    } else {
      const image = response.assets[0].base64;
      const uri = response.assets[0].uri;
      const capturedImageData = response.assets[0]; // Store the captured image data
      setImageData(capturedImageData);
      setImageUri(uri);
      sumbitImage(capturedImageData); 
    }
  };

  const showToast = (message: string) => {
    Toast.info({
      content: message,
      duration: 3,
      stackable: true,
    });
  };

  const sumbitImage = async (imageData: any) => {
    try {
      if (!imageData) throw new Error('No image data available.');
      const files: Array<{ content: ArrayBuffer; metadata: any }> = [];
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
            uid:  1234,
            success: true,
            thumburl: uri,
          },
        });
      }
      onChange(component, files);
      setUploadDone(true);
    } catch (e) {
      Alert.alert('Error', (e as any).message || 'Unknown error');
    }
  };

  const uploadedPreview = () => {
    let file = undefined;
    if ((data[component.comp_id] ?? []).length > 0) {
      file=data[component.comp_id][0]
    }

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
    return (
      <View>
        <>
          {file?.metadata?.success && (
            <View
              
              key={`img-${file?.metadata?.thumburl}`}>
              <View style={styles.fileContainer}>
                <Image
                  style={styles.fileImg}
                  source={imageSource}
                  accessibilityLabel={file?.metadata?.name}
                  testID={file?.metadata?.name}
                  resizeMode='contain'
                /> 

               {showDeleteIcon && (
                <Pressable
                  onPress={() => {
                    setImageData(null);
                    setImageUri(undefined);
                    onChange(component, []);
                    }}
                  style={{position:'absolute', right:10, top:5,width:40, height:40, backgroundColor:'rgba(0,0,0,0.8)', borderRadius:20, justifyContent:'center' , alignItems:'center'}}
                  >
                  <DeleteSvg width="20px" height={'20px'} fill={'white'} />
                </Pressable>
              )}  
         
              </View>
            </View>
          )} 
        </>
      </View>
    );
  }

  const renderCameraButton = () => {
    return (
      <View>
        {!imageUri ? <Button
          style={{ ...styles.btn, backgroundColor }}
          onPress={async () => {
            try {
              launchCamera(options, responseHandler);
            } catch (e) { }
          }}
          testID="Take a picture"
          {...rest}>
          <IconOutline name="camera" size={30} color={'white'} />
        </Button> : (
        (data[component.comp_id] ?? []).length > 0 && uploadedPreview()
      )}
     </View>
    );
  };


  return (
    <View>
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
              <Flex.Item
                style={{ flex: 0, marginRight: 8 }}
                onPress={() =>
                  component.label ? showToast(component.label) : null
                }>
                <AppText>{component.label}</AppText>
              </Flex.Item>
            )}
            <Flex.Item style={{ flex: 1 }}>{renderCameraButton()}</Flex.Item>
          </Flex>
        </Flex>
      </Form.Item> :  renderCameraButton() } 
    </View>
  );
};
