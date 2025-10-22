export interface ZaloUserInfo {
  id: string;
  name: string;
  avatar: string;
}

export const zaloAPI = {
  getUserInfo: async (): Promise<ZaloUserInfo | null> => {
    if (typeof window !== 'undefined' && (window as any).ZaloJavaScriptInterface) {
      try {
        const userInfoString = (window as any).ZaloJavaScriptInterface.getUserInfo();
        return JSON.parse(userInfoString);
      } catch (error) {
        console.error('Error getting Zalo user info:', error);
        return null;
      }
    }
    return {
      id: 'demo_user_' + Date.now(),
      name: 'Demo User',
      avatar: ''
    };
  },

  shareApp: () => {
    if (typeof window !== 'undefined' && (window as any).ZaloJavaScriptInterface) {
      try {
        (window as any).ZaloJavaScriptInterface.share({
          title: 'FoodZalo - Giao đồ ăn nhanh chóng',
          description: 'Đặt đồ ăn ngon, giao hàng tận nơi',
          thumbnail: ''
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    }
  },

  openLocation: (lat: number, lng: number) => {
    if (typeof window !== 'undefined' && (window as any).ZaloJavaScriptInterface) {
      try {
        (window as any).ZaloJavaScriptInterface.openLocation({
          latitude: lat,
          longitude: lng
        });
      } catch (error) {
        console.error('Error opening location:', error);
      }
    }
  },

  makePayment: (amount: number, orderId: string) => {
    if (typeof window !== 'undefined' && (window as any).ZaloJavaScriptInterface) {
      try {
        (window as any).ZaloJavaScriptInterface.pay({
          amount,
          orderId,
          description: 'Thanh toán đơn hàng FoodZalo'
        });
      } catch (error) {
        console.error('Error making payment:', error);
      }
    }
  }
};
