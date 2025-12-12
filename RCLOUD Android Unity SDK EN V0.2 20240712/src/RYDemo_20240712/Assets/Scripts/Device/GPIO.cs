using System;
using System.Text;
using static Scripts.Device.GPIO_Lib;

namespace Scripts.Device
{
    /// <summary>
    /// GPIO
    /// </summary>
    public class GPIO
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

        //private int fd; /// device port file description
    
        /// <summary>
        /// 
        /// </summary>
        public GPIO() 
        {
           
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
                GPIO_Lib.GetLibVersion(strVer);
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
        /// Get GPIO port list
        /// </summary>
        /// <returns></returns>
        public static string GetPortList()
        {
            StringBuilder portList = new StringBuilder(1024);
            try
            {
                int count = GPIO_Lib.ListPortSPath(portList, 1024);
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
            GPIO_Lib.EnableLog(4, logFolder);
        }

        /// <summary>
        /// Disable log function
        /// </summary>
        public static void DisableLog()
        {
            GPIO_Lib.DisableLog();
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
        /// Set GPIO
        /// </summary>
        /// <param name="strPath">GPID path</param>
        /// <param name="mode">High(1), Low(0).</param>
		/// <param name="timeout">delay time(ms).</param>
        /// <returns></returns>
        public int Set(String path, int mode, uint timeout)
        {
            if (path == null || mode > 1)
            {
                return (int)(eReturn = APIReturn.APICMDParmError);
            }

            try
            {
                eReturn = GPIO_Lib.GPIO_Set(path, mode, timeout);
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
        /// Read GPIO
        /// </summary>
        /// <param name="strPath">GPID path</param>
        /// <param name="data">GPIO data(High 1, Low 0).</param>
		/// <param name="datatlen">GPIO data length.</param>
        /// <returns></returns>
        public int Read(String path, byte [] data, int [] datatlen)
        {
            if (path == null || data == null || data.Length < 1 || 
                datatlen == null || datatlen.Length < 1)
            {
                return (int)(eReturn = APIReturn.APICMDParmError);
            }

            try
            {
                eReturn = GPIO_Lib.GPIO_Read(path, data, datatlen);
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
    }
}
