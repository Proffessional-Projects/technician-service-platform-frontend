const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

interface ValidateFileResult {
  isValid: boolean;
  error?: string;
}

export const validateFile = (
  file: File,
  allowedMimeTypes: string[],
): ValidateFileResult => {
  if (!allowedMimeTypes.includes(file.type)) {
    return {
      isValid: false,
      error: 'Invalid file type',
    };
  }

  if (file.size > MAX_FILE_SIZE) {
    return {
      isValid: false,
      error: 'File is too large. Maximum size is 5MB',
    };
  }

  return { isValid: true };
};
