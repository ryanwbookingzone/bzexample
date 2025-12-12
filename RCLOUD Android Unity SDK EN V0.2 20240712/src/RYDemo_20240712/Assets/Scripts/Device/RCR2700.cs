using System;
using System.Text;
using static Scripts.Device.RCR2700_Lib;

namespace Scripts.Device
{
    /// <summary>
    /// RCR2700 Reader
    /// </summary>
    public class RCR2700
    {
        /// <summary>
        /// API return result
        /// </summary>
        private APIReturn eReturn; 

        /// <summary>
        /// API return result
        /// </summary>
        public APIReturn Result
        {
            get { return eReturn; }
        }

        /// <summary>
        /// API return error code
        /// </summary>
        private APIError eError; ///

        /// <summary>
        /// API return error code
        /// </summary>
        public APIError error 
        {
            get { return eError; }
        }

        private int fd; /// device port file description
        private int addr; /// device address(0-255, default 0)
        private byte [] errorcode; /// device error code


        /// <summary>
        /// 
        /// </summary>
        public RCR2700() 
        {
            fd = 0;
            addr = 0;
            errorcode = new byte [1];
        }

        /// <summary>
        /// Lib Version
        /// </summary>
        /// <returns></returns>
        public static string GetLibVersion()
        {
            StringBuilder strVer = new StringBuilder(64);
            try
            {
                RCR2700_Lib.GetLibVersionEx(strVer);
            }
            catch (DllNotFoundException e)
            {
                strVer.Append(e.ToString());
            }
            catch (Exception e)
            {
                strVer.Append(e.ToString());
            }
            return strVer.ToString();
        }

        /// <summary>
        /// Get serial port list
        /// </summary>
        /// <returns></returns>
        public static string GetSerialPortList()
        {
            StringBuilder portList = new StringBuilder(1024);
            try
            {
                int count = RCR2700_Lib.ListPortSPathEx(portList, 1024);
            }
            catch (DllNotFoundException e)
            {
                portList.Append(e.ToString());
            }
            catch (Exception e)
            {
                portList.Append(e.ToString());
            }
            return portList.ToString();
        }

        /// <summary>
        /// Enable log function
        /// Android should have right of read/write file.
        /// </summary>
        /// <param name="logFolder"></param>
        public static void EnableLog(string logFolder)
        {
            RCR2700_Lib.EnableLog(4, logFolder);
        }

        /// <summary>
        /// Disable log function
        /// </summary>
        public static void DisableLog()
        {
            RCR2700_Lib.DisableLog();
        }

        /// <summary>
        /// Open serial port device
        /// </summary>
        /// <param name="portPath">serial port path, like /dev/ttyS6</param>
        /// <param name="baudRate">serial port baudrate, like 9600</param>
        /// <returns>true success, false failure</returns>
        public bool Open(string portPath, int baudRate)
        {
            if (IsOpen())
            {
                Close();
            }
            try
            {
                fd = RCR2700_Lib.OpenPort(portPath, baudRate);
            }
            catch (DllNotFoundException e)
            {
                eReturn = APIReturn.DLL_ERROR_LOADLIBRARY;
            }
            catch (Exception e)
            {
                eReturn = APIReturn.DLL_ERROR_INVOKE;
            }

            if (fd > 0)
            {
                eReturn = APIReturn.APICMDSuccess;
            }
            else
            {
                eReturn = APIReturn.APICMDFailure;
            }
            return (eReturn == APIReturn.APICMDSuccess);
        }

        /// <summary>
        /// Close device
        /// </summary>
        /// <returns>true success, false failure</returns>
        public bool Close()
        {
            if (IsOpen())
            {
                if (RCR2700_Lib.ClosePort(fd))
                {
                    fd = 0;
                    eReturn = APIReturn.APICMDSuccess;
                }
                else 
                {
                    eReturn = APIReturn.APICMDFailure;     
                }
            }
            else
            {
                eReturn = APIReturn.APICMDParmError;
            }
            return (eReturn == APIReturn.APICMDSuccess);
        }

        /// <summary>
        /// Is device open
        /// </summary>
        /// <returns></returns>
        public bool IsOpen()
        {
            return fd > 0;
        }

        /// <summary>
        /// API return result string
        /// </summary>
        /// <returns></returns>
        public string ReturnResultString()
        {
            StringBuilder strResult = new StringBuilder();
            strResult.AppendFormat(Utils.EnumHelper.EnumExtensions.GetDescription(eReturn)
                + " ({0})", (int)eReturn);
            return strResult.ToString();
        }

        /// <summary>
        /// API return error code string
        /// </summary>
        /// <returns></returns>
        public string ErrorCodeString() 
        {
            StringBuilder strResult = new StringBuilder();
            int iErr = (int)eError;
            strResult.AppendFormat(Utils.EnumHelper.EnumExtensions.GetDescription(eError)
                + " ({0}[{1:X2}])", iErr, iErr);
            return strResult.ToString();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        private APIError BytesToAPIError(byte [] er)
        {
            APIError e = APIError.APIErrUnknown;
            switch (er[0]) // TODO:
            {
                case 0x00: e = APIError.APIErrOK; break;
                case 0x01: e = APIError.APIErrNoCard; break;
                case 0x02: e = APIError.APIErrAnti; break;
                case 0x03: e = APIError.APIErrDBE; break;
                case 0x04: e = APIError.APIErrData; break;
                case 0x05: e = APIError.APIErrAuth; break;

                case 0x0D: e = APIError.APIErrValue; break;
                case 0x0E: e = APIError.APIErrCard; break;
                case 0x0F: e = APIError.APIErrTimeOut; break;
                case 0x10: e = APIError.APIErrPara; break;
                case 0x11: e = APIError.APIErrOther; break;
                case 0x12: e = APIError.APIErrCMDFilure; break;

                default: break;
            }
            return e;
        }

        /// <summary>
        /// Device firmware version
        /// </summary>
        /// <returns></returns>
        public string GetDeviceVersion()
        {
            if (!IsOpen())
            {
                return "";
            }

            StringBuilder strVer = new StringBuilder(64);
            try
            {
                eReturn = RCR2700_Lib.GetDeviceVersion(fd, addr, strVer);
            }
            catch (DllNotFoundException e)
            {
                eReturn = APIReturn.DLL_ERROR_LOADLIBRARY;
            }
            catch (Exception e)
            {
                eReturn = APIReturn.DLL_ERROR_INVOKE;
            }
            if (eReturn == APIReturn.APICMDSuccess)
            {
               return strVer.ToString();
            }
            else
            {
                return "";
            }
        }

        /// <summary>
        /// Set the buzzer of the device.
        /// </summary>
        /// <param name="bztime">the time of buzzering(0-255) which the unit time is 10ms.</param>
        /// <returns></returns>
        public int SetDeviceBuzzer(byte bztime)
        {
            if (!IsOpen())
            {
                return (int)(eReturn = APIReturn.APICMDParmError);
            }

            try
            {
                eReturn = RCR2700_Lib.SetDeviceBuzzer(fd, addr, bztime);
            }
            catch (DllNotFoundException e)
            {
                eReturn = APIReturn.DLL_ERROR_LOADLIBRARY;
            }
            catch (Exception e)
            {
                eReturn = APIReturn.DLL_ERROR_INVOKE;
            }

            return (int)eReturn;
        }

        /// <summary>
        /// Set the buzzer of the device.
        /// </summary>
        /// <param name="freq">buzzer frequency mode(0-20).</param>
		/// <param name="onTime">buzzer on time(unit time is 10ms, range: 0-255).</param>
		/// <param name="offTime">buzzer off time(unit time is 10ms, range: 0-255).</param>
		/// <param name="number">number of buzzer on or off(0-255).</param>
        /// <returns></returns>
        public int SetDeviceBuzzerEx(byte freq, byte onTime, byte offTime, byte number)
        {
            if (!IsOpen())
            {
                return (int)(eReturn = APIReturn.APICMDParmError);
            }

            try
            {
                eReturn = RCR2700_Lib.SetDeviceBuzzerEx(fd, addr, freq, onTime, offTime, number);
            }
            catch (DllNotFoundException e)
            {
                eReturn = APIReturn.DLL_ERROR_LOADLIBRARY;
            }
            catch (Exception e)
            {
                eReturn = APIReturn.DLL_ERROR_INVOKE;
            }

            return (int)eReturn;
        }

        /// <summary>
        /// Set the LED of the device, enable auto LED gradient or nor.
        /// </summary>
        /// <param name="enable">whether or not enable auto LED gradient(0: disable 1: enable).</param>
        /// <returns></returns>
        public int SetLEDAutoGradient(byte enable)
        {
            if (!IsOpen() || enable > 1)
            {
                return (int)(eReturn = APIReturn.APICMDParmError);
            }

            try
            {
                eReturn = RCR2700_Lib.SetLEDAutoGradient(fd, addr, enable);
            }
            catch (DllNotFoundException e)
            {
                eReturn = APIReturn.DLL_ERROR_LOADLIBRARY;
            }
            catch (Exception e)
            {
                eReturn = APIReturn.DLL_ERROR_INVOKE;
            }

            return (int)eReturn;
        }

        /// <summary>
        /// Set the LED of the device, enable LED always light or nor.
        /// </summary>
        /// <param name="color">color when LED always light(1: Red, 2: Green, 3: Blue, 4: Yellow, 5: Purple, 6: Cyan, 7: White).</param>
        /// <param name="alwaysLight">whether or not enable LED always light(0: disable 1: enable).</param>
        /// <returns></returns>
        public int SetLEDAlwaysLight(byte color, byte alwaysLight)
        {
            if (!IsOpen() || color > 7 || alwaysLight > 1)
            {
                return (int)(eReturn = APIReturn.APICMDParmError);
            }

            try
            {
                eReturn = RCR2700_Lib.SetLEDAlwaysLight(fd, addr, color, alwaysLight);
            }
            catch (DllNotFoundException e)
            {
                eReturn = APIReturn.DLL_ERROR_LOADLIBRARY;
            }
            catch (Exception e)
            {
                eReturn = APIReturn.DLL_ERROR_INVOKE;
            }
            
            return (int)eReturn;
        }

        /// <summary>
        /// Set the LED of the device, flash LED.
        /// </summary>
        /// <param name="color">color when LED always light(1: Red, 2: Green, 3: Blue, 4: Yellow, 5: Purple, 6: Cyan, 7: White).</param>
        /// <param name="flashTime">time unit of LED On and Off, time unit is 100ms(when equal to 1, it means turn On and Off LED 100ms).</param>
		/// <param name="flashNum">the number of LED flashing(0-255, when equal to 0 means turn off LED, when equal to 255 means infinite flashing).</param>
        /// <returns></returns>
        public int SetLEDFlashing(byte color, byte flashTime, byte flashNum)
        {
            if (!IsOpen() || color > 7)
            {
                return (int)(eReturn = APIReturn.APICMDParmError);
            }

            try
            {
                eReturn = RCR2700_Lib.SetLEDFlashing(fd, addr, color, flashTime, flashNum);
            }
            catch (DllNotFoundException e)
            {
                eReturn = APIReturn.DLL_ERROR_LOADLIBRARY;
            }
            catch (Exception e)
            {
                eReturn = APIReturn.DLL_ERROR_INVOKE;
            }
            
            return (int)eReturn;
        }

        /// <summary>
        /// Mifare A Get UID Of Card(4 or 7 byte)
        /// </summary>
        /// <param name="uid">buffer(at least 8 byte space) to store the uid of the card.</param>
        /// <param name="uidlen">in: buffer to store the size of the "uid" buffer.
        ///                      out:	size of the card uid </param>
        /// <returns></returns>
        public int MFAGetCardUID(byte [] uid, byte [] uidlen)
        {
            if (!IsOpen() || uid == null || uid.Length < 7)
            {
                return (int)(eReturn = APIReturn.APICMDParmError);
            }

            try
            {
                eReturn = RCR2700_Lib.MFAGetCardUID(fd, addr, uid, uidlen, errorcode);
            }
            catch (DllNotFoundException e)
            {
                eReturn = APIReturn.DLL_ERROR_LOADLIBRARY;
            }
            catch (Exception e)
            {
                eReturn = APIReturn.DLL_ERROR_INVOKE;
            }

            if (eReturn == APIReturn.APICMDFailure) 
            {
                eError = BytesToAPIError(errorcode);
            }
           
            return (int)eReturn;
        }

        /// <summary>
        /// Load key of card to device for auth
        /// </summary>
        /// <param name="key">key of card(6 byte) which is hex data.</param>
        /// <returns></returns>
        public int MFALoadKey(byte [] key)
        {
            if (!IsOpen() || key == null || key.Length < 6)
            {
                return (int)(eReturn = APIReturn.APICMDParmError);
            }

            try
            {
                eReturn = RCR2700_Lib.MFALoadKey(fd, addr, key, errorcode);
            }
            catch (DllNotFoundException e)
            {
                eReturn = APIReturn.DLL_ERROR_LOADLIBRARY;
            }
            catch (Exception e)
            {
                eReturn = APIReturn.DLL_ERROR_INVOKE;
            }

            if (eReturn == APIReturn.APICMDFailure) 
            {
                eError = BytesToAPIError(errorcode);
            }
           
            return (int)eReturn;
        }

        /// <summary>
        /// Save key of card to EEPROM for auth
        /// </summary>
        /// <param name="mode">key type for card(0: KeyA 1: KeyB).</param>
        /// <param name="keynum">key number(0-15).</param>
		/// <param name="key">key of card(6 byte) which is hex data.</param>
        /// <returns></returns>
        public int MFASaveKeyToEE(byte mode, byte keynum, byte [] key)
        {
            if (!IsOpen() || mode > 1 || keynum > 15 || key == null || key.Length < 6)
            {
                return (int)(eReturn = APIReturn.APICMDParmError);
            }

            try
            {
                eReturn = RCR2700_Lib.MFASaveKeyToEE(fd, addr, mode, keynum, key, errorcode);
            }
            catch (DllNotFoundException e)
            {
                eReturn = APIReturn.DLL_ERROR_LOADLIBRARY;
            }
            catch (Exception e)
            {
                eReturn = APIReturn.DLL_ERROR_INVOKE;
            }

            if (eReturn == APIReturn.APICMDFailure) 
            {
                eError = BytesToAPIError(errorcode);
            }
           
            return (int)eReturn;
        }

        /// <summary>
        /// Load key of card from EEPROM for auth
        /// </summary>
        /// <param name="mode">key type for card(0: KeyA 1: KeyB).</param>
        /// <param name="keynum">key number(0-15).</param>
        /// <returns></returns>
        public int MFALoadKeyFromEE(byte mode, byte keynum)
        {
            if (!IsOpen() || mode > 1 || keynum > 15)
            {
                return (int)(eReturn = APIReturn.APICMDParmError);
            }

            try
            {
                eReturn = RCR2700_Lib.MFALoadKeyFromEE(fd, addr, mode, keynum, errorcode);
            }
            catch (DllNotFoundException e)
            {
                eReturn = APIReturn.DLL_ERROR_LOADLIBRARY;
            }
            catch (Exception e)
            {
                eReturn = APIReturn.DLL_ERROR_INVOKE;
            }

            if (eReturn == APIReturn.APICMDFailure) 
            {
                eError = BytesToAPIError(errorcode);
            }
           
            return (int)eReturn;
        }

        /// <summary>
        /// Mifare A auth block of card(S50/S70), must request->anti-collision->select first.
        /// </summary>
        /// <param name="mode">the auth type(0: Key A, 1: Key B, default 0).</param>
        /// <param name="block">the auth block which is the index of card sector(S50: 0-63 S70: 0-255).</param>
        /// <param name="uid">uid uid of card(only support last 4 byte) which is hex data.</param>
        /// <param name="uidlen">the size of card uid(default 4).</param>
        /// <returns></returns>
        public int MFAAuthKey(byte mode, byte block, byte [] uid, byte uidlen)
        {
            if (!IsOpen() || mode > 1 || uid == null || uid.Length < 4 || uidlen != 4)
            {
                return (int)(eReturn = APIReturn.APICMDParmError);
            }

            try
            {
                eReturn = RCR2700_Lib.MFAAuthKey(fd, addr, mode, block, uid, uidlen, errorcode);
            }
            catch (DllNotFoundException e)
            {
                eReturn = APIReturn.DLL_ERROR_LOADLIBRARY;
            }
            catch (Exception e)
            {
                eReturn = APIReturn.DLL_ERROR_INVOKE;
            }

            if (eReturn == APIReturn.APICMDFailure) 
            {
                eError = BytesToAPIError(errorcode);
            }
           
            return (int)eReturn;
        }

        /// <summary>
        /// Mifare A read block data of a sector of card(S50/S70), must auth card first.
        /// </summary>
        /// <param name="block">the block index of card(S50: 0-63 S70: 0-255).</param>
        /// <param name="blocknum">the block number of card(1-4).</param>
        /// <param name="data">buffer to store the read block data of an card which is (16 * blocknum) byte length.</param>
        /// <returns></returns>
        public int MFAReadBlock(byte block, byte blocknum, byte [] data)
        {
            if (!IsOpen() || blocknum > 4 || data == null || data.Length < blocknum * 16)
            {
                return (int)(eReturn = APIReturn.APICMDParmError);
            }

            try
            {
                eReturn = RCR2700_Lib.MFAReadBlock(fd, addr, block, blocknum, data, errorcode);
            }
            catch (DllNotFoundException e)
            {
                eReturn = APIReturn.DLL_ERROR_LOADLIBRARY;
            }
            catch (Exception e)
            {
                eReturn = APIReturn.DLL_ERROR_INVOKE;
            }

            if (eReturn == APIReturn.APICMDFailure) 
            {
                eError = BytesToAPIError(errorcode);
            }
           
            return (int)eReturn;
        }

        /// <summary>
        /// Mifare A write block data of a sector of card(S50/S70), must auth card first.
        /// </summary>
        /// <param name="block">the block index of card(S50: 0-63 S70: 0-255).</param>
        /// <param name="blocknum">the block number of card(1-4).</param>
        /// <param name="data">buffer to store the write block sector of an card which is (16 * blocknum) byte length.</param>
        /// <returns></returns>
        public int MFAWriteBlock(byte block, byte blocknum, byte [] data)
        {
            if (!IsOpen() || blocknum > 4 || data == null || data.Length < blocknum * 16)
            {
                return (int)(eReturn = APIReturn.APICMDParmError);
            }

            try
            {
                eReturn = RCR2700_Lib.MFAWriteBlock(fd, addr, block, blocknum, data, errorcode);
            }
            catch (DllNotFoundException e)
            {
                eReturn = APIReturn.DLL_ERROR_LOADLIBRARY;
            }
            catch (Exception e)
            {
                eReturn = APIReturn.DLL_ERROR_INVOKE;
            }

            if (eReturn == APIReturn.APICMDFailure) 
            {
                eError = BytesToAPIError(errorcode);
            }
           
            return (int)eReturn;
        }
    }
}
