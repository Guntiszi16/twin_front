import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react";
import { FileInput } from ".";

describe("FileInput", () => {
  const mockOnChange = jest.fn();
  const mockThemeContext = {
    theme: { isDark: false, toggleThemets: () => {} },
  };

  const defaultProps = {
    data: {
      fileData: [],
    },
    component: {
      comp_id: "fileData",
    },
    args: {},
    onChange: mockOnChange,
  };

  // Mocking FileReader
  const mockFileReader = (result) => {
    const fileReaderMock = {
      readAsArrayBuffer: (file) => {
        fileReaderMock["onload"]({
          target: {
            result,
          },
        });
      },
      result,
    };

    //@ts-ignore
    window.FileReader = jest.fn(() => fileReaderMock);

    return fileReaderMock;
  };

  beforeEach(() => {
    jest.clearAllMocks();

    global.URL.createObjectURL = jest.fn((blob: any) => `blob:${blob.size}`);
  });

  it("should render correctly", () => {
    const { getByTestId } = render(<FileInput {...defaultProps} />);

    // Check if the upload icon is rendered
    expect(getByTestId("upload-file-icon")).toBeInTheDocument();
  });

  it("should call onChange when file is uploaded", async () => {
    const mockFile = new File(["dummy content"], "example.txt", {
      type: "text/plain",
    });

    const mockFileReaderInstance = mockFileReader("dummy-content");

    const { getByTestId } = render(<FileInput {...defaultProps} />);

    const fileInput = getByTestId("file-upload");

    // Simulate file upload
    fireEvent.change(fileInput, {
      target: { files: [mockFile] },
    });

    await waitFor(() => {
      expect(mockOnChange).toHaveBeenCalledTimes(1);
      expect(mockOnChange).toHaveBeenCalledWith(defaultProps.component, [
        {
          content: "dummy-content",
          metadata: {
            name: "example.txt",
            size: mockFile.size,
            type: mockFile.type,
            thumbUrl: `blob:${mockFile.size}`,
            uid: expect.any(String), // UID is dynamically generated
          },
        },
      ]);
    });
  });

  it("should remove a file when 'onRemove' is called", async () => {
    const fileToRemove = {
      content: "dummy-content",
      metadata: {
        name: "example.txt",
        thumbUrl: "some-url",
        uid: "unique-id",
      },
    };

    const propsWithFiles = {
      ...defaultProps,
      data: {
        fileData: [fileToRemove],
      },
    };

    const { getByRole } = render(<FileInput {...propsWithFiles} />);

    const removeButton = getByRole("button");

    // Simulate removing the file
    fireEvent.click(removeButton);

    // Check that onChange is called with the updated file list
    await waitFor(() => {
      expect(mockOnChange).toHaveBeenCalledWith(defaultProps.component, [
        fileToRemove,
      ]);
    });
  });
});
