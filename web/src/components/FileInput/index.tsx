import React, { useContext, useEffect, useState, useRef } from "react";
import { Upload } from "antd";
import { ReactComponent as UploadFileIcon } from "@twin-shared/lib/assets/uploadfileicon.svg";
import { randomId } from "@twin-shared";
import { ThemeContext } from "../../providers";

// Global state for tracking active dropzone
let activeDropzoneId: string | null = null;

interface FileMetadata {
  name: string;
  size: number;
  type: string;
  thumbUrl: string;
  uid: string;
}

interface FileObject {
  content: ArrayBuffer | null;
  metadata: FileMetadata;
}

interface FileInputProps {
  data: any;
  component: any;
  args: any;
  onChange: (component: any, value: any) => void;
}

export const FileInput = (props: FileInputProps) => {
  const { data, component, onChange, args, ...rest } = props;
  const [files, setFiles] = useState<FileObject[]>(data[component.comp_id] ?? []);
  const [isDragging, setIsDragging] = useState(false);
  const { theme } = useContext(ThemeContext);
  const dropZoneRef = useRef<HTMLDivElement>(null);
  const dropzoneId = useRef(randomId());
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (files.length > 0) {
      onChange(component, files);
    }
  }, [files]);

  useEffect(() => {
    const handleGlobalPaste = async (e: ClipboardEvent) => {
      if (activeDropzoneId !== dropzoneId.current) return;

      const items = e.clipboardData?.items;
      if (!items) return;

      const fileItems = Array.from(items).filter(item => item.kind === 'file');
      if (fileItems.length === 0) return;

      const files = fileItems.map(item => item.getAsFile()).filter(Boolean);
      if (files.length > 0) {
        await handleFiles(files);
      }
    };

    window.addEventListener('paste', handleGlobalPaste);
    return () => {
      window.removeEventListener('paste', handleGlobalPaste);
    };
  }, []);

  const readFile = (file: File): Promise<FileObject> => {
    const reader = new FileReader();
    return new Promise((resolve, reject) => {
      reader.onload = (event) => {
        resolve({
          content: event.target?.result as ArrayBuffer,
          metadata: {
            name: file.name,
            size: file.size,
            type: file.type,
            thumbUrl: URL.createObjectURL(file),
            uid: randomId(),
          },
        });
      };
      reader.onerror = (event) => {
        reject(event.target.error);
      };
      reader.readAsArrayBuffer(file);
    });
  };

  const handleFiles = async (fileList: File[]) => {
    try {
      const filePromises = Array.from(fileList).map(async (file) => {
        const fileObj = await readFile(file);
        return fileObj;
      });
      
      const newFiles = await Promise.all(filePromises);
      setFiles((prev) => {
        // Filter out any duplicates based on file name and size
        const uniqueNewFiles = newFiles.filter(newFile => 
          !prev.some(existingFile => 
            existingFile.metadata.name === newFile.metadata.name && 
            existingFile.metadata.size === newFile.metadata.size
          )
        );
        return [...prev, ...uniqueNewFiles];
      });
    } catch (error) {
      console.error('Error handling files:', error);
    }
  };

  const onFileUpload = async ({ onError, onSuccess, file }: any) => {
    try {
      const fileObj = await readFile(file);
      setFiles((prev) => {
        // Check if file already exists
        const exists = prev.some(
          existingFile => 
            existingFile.metadata.name === fileObj.metadata.name && 
            existingFile.metadata.size === fileObj.metadata.size
        );
        if (exists) {
          return prev;
        }
        return [...prev, fileObj];
      });
      onSuccess(file);
    } catch (err) {
      onError(err);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    activeDropzoneId = dropzoneId.current;
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (activeDropzoneId === dropzoneId.current) {
      activeDropzoneId = null;
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    activeDropzoneId = null;
    const droppedFiles = e.dataTransfer.files;
    await handleFiles(Array.from(droppedFiles));
  };

  const handleMouseEnter = () => {
    activeDropzoneId = dropzoneId.current;
  };

  const handleMouseLeave = () => {
    if (activeDropzoneId === dropzoneId.current) {
      activeDropzoneId = null;
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    if (selectedFiles.length > 0) {
      await handleFiles(selectedFiles);
      // Reset the input value to allow selecting the same file again
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleRemove = (file: any) => {
    try {
      const _files = files.filter((a) => a.metadata.uid !== file.uid);
      setFiles(_files);
      onChange(component, _files);
    } catch (error) {
      console.error('Error removing file:', error);
    }
  };

  return (
    <div className="flex justify-center items-center w-full h-full my-2">
      <div
        ref={dropZoneRef}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onPointerEnter={handleMouseEnter}
        onPointerLeave={handleMouseLeave}
        onClick={handleClick}
        className={`max-w-full p-3 border rounded-lg transition-all duration-200 ${
          isDragging
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
            : 'border-gray-300 hover:border-blue-400 dark:border-gray-600 dark:hover:border-blue-400'
        }`}
        style={{
          backgroundColor: theme.isDark ? '#1e293b' : 'white',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          overflow: 'hidden',
          touchAction: 'none',
          borderWidth: '2px',
          width:'100%'
        }}
        tabIndex={0}
      >
        <div className="flex flex-col items-center justify-center w-full h-full" 
          onClick={(e) => e.stopPropagation()}>
          <Upload
           listType="picture"
            multiple={true}
            name={component.comp_id}
            customRequest={(req) => onFileUpload(req)}
            fileList={(data[component.comp_id] ?? []).map((file) => {
            // fileList={(files).map((file) => {  
              const { metadata, content } = file; 
              const isImage = metadata.type?.startsWith("image");
              const isVideo = metadata.type?.startsWith("video");
 
              const thumbUrl = isVideo
                ? require('../../assets/images/play-button.png')
                : isImage
                  ? metadata.thumbUrl || (content ? `data:${metadata.type};base64,${content}` : undefined)
                  : undefined;
              return {
                name: metadata.name,
                thumbUrl,
                uid: metadata.uid || randomId(),
                showRemove: true,
                };
            })}
            onRemove={(file) => {
              event?.stopPropagation();
              handleRemove(file);
            }}
            {...args}
            {...rest}
            className={`w-full ${
              theme.isDark ? 'file-upload-dark' : ''
            }`}
            type="drag"
            style={{
              overflow: 'hidden',
            }}
          >
            <div className="flex flex-col items-center justify-center text-center">
              <UploadFileIcon
                className={`w-12 h-12 mb-1 transition-transform duration-200 ${
                  isDragging ? 'scale-200' : ''
                }`}
                data-testid="upload-file-icon"
              />
              <p 
                style={{color: theme.colors.primary}}
                className="text-lg font-bold mb-2"
              >
                Upload your files
              </p>
              <p className="text-lg text-gray-500 dark:text-gray-400 mb-0">
                Drop or paste
              </p>
              <p className="text-lg text-gray-500 dark:text-gray-400 mb-4">
                here
              </p>
            </div>
          </Upload>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileChange}
          style={{ display: 'none' }}
          data-testid="file-upload"
          multiple
          accept="*/*"
        />
      </div>
    </div>
  );
};
