using System;
using System.Collections;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Text;

namespace Scripts.Device
{
    public class GPIO_Lib
    {
        const string DLL_NAME = "gpio";//"libgpio.so";

        #region Log Funcion
		/// <summary>
		/// Enable write log to file and error stream.
		/// </summary>
		/// <param name="level">log level
		/// level value:
		/// | value	 | 	meaning	    | 
		/// | ------   |------------- | 
		/// | 0	|  disable log  |	
		/// | 1	|  enable log at MESSAGE level  |
		/// | 2	|  enable log at DEBUG level  |	
		/// | 3	|  enable log at WARNING level  |
		/// | 4	|  enable log at ERROR level, record request and response data |	</param>
		/// <param name="logdir">log file record folder, if NULL, the log folder default to subdirectory "log" of the app which invoke this library</param>
		/// <returns></returns>
        [DllImport(DLL_NAME, EntryPoint = "EnableLog", CharSet = CharSet.Ansi)]
        public static extern bool EnableLog(int level, string logdir);

		/// <summary>
		/// Disable log
		/// </summary>
		[DllImport(DLL_NAME, EntryPoint = "DisableLog")]
		public static extern void DisableLog();

		#endregion

		#region DLL Libaray Version
		/// <summary>
		/// Get the library version number as a string. 
		/// </summary>
		/// <param name="strVer">lib version(Ascii), at lease 64 bytes space.</param>
		/// <returns>.</returns> 
		[DllImport(DLL_NAME, EntryPoint = "GetLibVersion", CharSet = CharSet.Ansi)]
		public static extern void GetLibVersion(StringBuilder strVer);
		#endregion

        #region Open/Close Device
        /// <summary>
		/// List the serial ports available on the system.
        ///
		/// The result obtained is a string of all the serial ports path separated by a 
        /// one '|'.
        /// 
        ///The result should be freed after use by yourself
        ///
        /// the result pathlist list have following format:
   		/// "/proc/rp_gpio/gpio001|/proc/rp_gpio/gpio002"
        ///
        /// </summary>
		/// <param name="pathlist">If any error is returned, the variable pointed to by
        ///      pathlist will be set to "". Otherwise, it will be set
        ///      to point to the serial ports path string. Must not be NULL.</param>
        /// <param name="pathlen">the size of the "pathlist" buffer</param>
		/// <returns>> 0 the number of serial ports, == 0 don't have one serial ports</returns>
		[DllImport(DLL_NAME, EntryPoint = "ListPortSPath")]
		public static extern int ListPortSPath(StringBuilder pathlist, int pathlen);

		/// <summary>
		/// Open the specified device port.
		/// </summary>
		/// <param name="devpath">pointer to a port path(serial port: "/dev/ttyS6"),
        ///  if NULL, automatic open the port on system (devparam: serial port: 9600, USB HID: 0)
        ///  and check whether or not the specified device.</param>
        /// <param name="devparam">port parameter to use when opening the device port.
        ///  if device port is serial port, meaning the baudrate of port, 9600, 14400, 19200, 38400, 57600, 115200, default is 9600.</param>
		/// <returns> > 0 open success, the port file descriptor, <= 0 meaning open failure</returns>
		//[DllImport(DLL_NAME, EntryPoint = "OpenPort", CharSet = CharSet.Ansi)]
		//public static extern int OpenPort(string devpath, int devparam);

		/// <summary>
		/// Close the specified serial port.
		/// </summary>
		/// <param name="portfd">the device port file description. Must not be <= 0</param>
		/// <returns>true upon success, false meaning a close failure.</returns>
		//[DllImport(DLL_NAME, EntryPoint = "ClosePort")]
		//public static extern bool ClosePort(int portfd);
		#endregion

        #region Get/Set Device Control

		/// <summary>
		/// Set GPIO.
		/// </summary>
        /// <param name="strPath">GPID path</param>
		/// <param name="mode">High(1), Low(0).</param>
		/// <param name="timeout">delay time(ms).</param>
		/// <returns>reference to the @ref APIReturn.</returns>
		[DllImport(DLL_NAME, EntryPoint = "GPIO_Set", CharSet = CharSet.Ansi)]
		public static extern APIReturn GPIO_Set(string strPath, int mode, uint timeout);

        /// <summary>
		/// Read GPIO.
		/// </summary>
        /// <param name="strPath">GPID path</param>
		/// <param name="data">GPIO data(High 1, Low 0).</param>
		/// <param name="datalen">GPIO data length.</param>
		/// <returns>reference to the @ref APIReturn.</returns>
		[DllImport(DLL_NAME, EntryPoint = "GPIO_Read")]
		public static extern APIReturn GPIO_Read(string strPath, byte [] data, int [] datalen);
		
        #endregion

		#region API Return Value
		/// <summary>
		/// API function return value.
		/// </summary>
		public enum APIReturn
		{
			APICMDSuccess = 0,  ///< command execute ok
			APICMDFailure = -1, ///< command execute error
			APICMDParmError = -2, ///< API parameter error
			APIWriteError = -3, ///< write data error
			APIWriteTimeOut = -4, ///<  write data timeout
			APIReadError = -5, ///< read data error
			APIReadTimeOut = -6, ///< read data timeout
			
			//
			DLL_ERROR_LOADLIBRARY      = -127, ///< DLL Load Failure
			DLL_ERROR_INVOKE           = -255, /// Invoke dll error, maybe memory error
		}
		#endregion
    }
}

