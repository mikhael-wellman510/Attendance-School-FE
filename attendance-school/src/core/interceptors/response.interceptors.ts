export const responseSuccess = (response: any) => {
  return response;
};

export const responseError = async (error: any) => {
  return Promise.reject(error);
};
