using System;
using System.Collections;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Text;

namespace Scripts.Device
{
    public class RCR2700_Lib
    {
        const string DLL_NAME = "rcr2700";//"librcr2700.so";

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
		/// <returns></returns>
		[DllImport(DLL_NAME, EntryPoint = "GetLibVersionEx", CharSet = CharSet.Ansi)]
		public static extern void GetLibVersionEx(StringBuilder strVer);

		/// <summary>
		/// Get the library version number as a string..
		/// </summary>
		/// <returns>lib version(Ascii).</returns> 
		[DllImport(DLL_NAME, EntryPoint = "GetLibVersion", CharSet = CharSet.Ansi)]
		public static extern StringBuilder GetLibVersion();
		#endregion

        #region Open/Close Device

        /// <summary>
		/// List the serial ports available on the system.
        ///
		/// The result obtained is a string of all the serial ports path terminated by a 
        /// one '\0', The last one path is terminated by a two '\0'. The user should 
        /// allocate a variable of type "char *" which its memory is 256 byte at least 
        /// to receive the result.
        /// 
        ///The result should be freed after use by yourself
        ///
        /// the result pathlist list have following format:
        ///"/dev/ttyS1\0/dev/ttyS2\0\0"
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
		/// List the serial ports available on the system.
        ///
		/// The result obtained is a string of all the serial ports path separated by a 
        /// one '|'.
        /// 
        ///The result should be freed after use by yourself
        ///
        /// the result pathlist list have following format:
        ///"/dev/ttyS1|/dev/tty2"
        ///
        /// </summary>
		/// <param name="pathlist">If any error is returned, the variable pointed to by
        ///      pathlist will be set to "". Otherwise, it will be set
        ///      to point to the serial ports path string. Must not be NULL.</param>
        /// <param name="pathlen">the size of the "pathlist" buffer</param>
		/// <returns>> 0 the number of serial ports, == 0 don't have one serial ports</returns>
		[DllImport(DLL_NAME, EntryPoint = "ListPortSPathEx")]
		public static extern int ListPortSPathEx(StringBuilder pathlist, int pathlen);

		/// <summary>
		/// Open the specified device port.
		/// </summary>
		/// <param name="devpath">pointer to a port path(serial port: "/dev/ttyS6"),
        ///  if NULL, automatic open the port on system (devparam: serial port: 9600, USB HID: 0)
        ///  and check whether or not the specified device.</param>
        /// <param name="devparam">port parameter to use when opening the device port.
        ///  if device port is serial port, meaning the baudrate of port, 9600, 14400, 19200, 38400, 57600, 115200, default is 9600.</param>
		/// <returns> > 0 open success, the port file descriptor, <= 0 meaning open failure</returns>
		[DllImport(DLL_NAME, EntryPoint = "OpenPort", CharSet = CharSet.Ansi)]
		public static extern int OpenPort(string devpath, int devparam);

		/// <summary>
		/// Close the specified serial port.
		/// </summary>
		/// <param name="portfd">the device port file description. Must not be <= 0</param>
		/// <returns>true upon success, false meaning a close failure.</returns>
		[DllImport(DLL_NAME, EntryPoint = "ClosePort")]
		public static extern bool ClosePort(int portfd);
		#endregion

        #region Get/Set Device Control

		/// <summary>
		/// Get device version information.
		/// </summary>
        /// <param name="portfd">the device port file description. Must not be <= 0</param>
		/// <param name="devaddr">device address(0-255, default 0).</param>
		/// <param name="strVersion">device version info which at least 64 byte(ASCII).</param>
		/// <returns>reference to the @ref APIReturn.</returns>
		[DllImport(DLL_NAME, EntryPoint = "GetDeviceVersion")]
		public static extern APIReturn GetDeviceVersion(int portfd, int devaddr, StringBuilder strVersion);

        /// <summary>
		/// Set the buzzer of the device.
		/// </summary>
        /// <param name="portfd">the device port file description. Must not be <= 0</param>
		/// <param name="devaddr">device address(0-255, default 0).</param>
		/// <param name="bztime">the time of buzzering(0-255) which the unit time is 10ms.</param>
		/// <returns>reference to the @ref APIReturn.</returns>
		[DllImport(DLL_NAME, EntryPoint = "SetDeviceBuzzer")]
		public static extern APIReturn SetDeviceBuzzer(int portfd, int devaddr, byte enable);
		
		/// <summary>
		/// Set the buzzer of the device.
		/// </summary>
        /// <param name="portfd">the device port file description. Must not be <= 0</param>
		/// <param name="freq">buzzer frequency mode(0-20).</param>
		/// <param name="onTime">buzzer on time(unit time is 10ms, range: 0-255).</param>
		/// <param name="offTime">buzzer off time(unit time is 10ms, range: 0-255).</param>
		/// <param name="number">number of buzzer on or off(0-255).</param>
		/// <returns>reference to the @ref APIReturn.</returns>
		[DllImport(DLL_NAME, EntryPoint = "SetDeviceBuzzerEx")]
		public static extern APIReturn SetDeviceBuzzerEx(int portfd, int devaddr, byte freq, byte onTime, byte offTime, byte number);
        
		/// <summary>
		/// Set the LED of the device, enable auto LED gradient or nor.
		/// </summary>
        /// <param name="portfd">the device port file description. Must not be <= 0</param>
		/// <param name="devaddr">device address(0-255, default 0).</param>
		/// <param name="enable">whether or not enable auto LED gradient(0: disable 1: enable).</param>
		/// <returns>reference to the @ref APIReturn.</returns>
		[DllImport(DLL_NAME, EntryPoint = "SetLEDAutoGradient")]
		public static extern APIReturn SetLEDAutoGradient(int portfd, int devaddr, byte enable);

        /// <summary>
		/// Set the LED of the device, enable LED always light or nor.
		/// </summary>
        /// <param name="portfd">the device port file description. Must not be <= 0</param>
		/// <param name="devaddr">device address(0-255, default 0).</param>
		/// <param name="color">color when LED always light(1: Red, 2: Green, 3: Blue, 4: Yellow, 5: Purple, 6: Cyan, 7: White).</param>
        /// <param name="alwaysLight">whether or not enable LED always light(0: disable 1: enable).</param>
		/// <returns>reference to the @ref APIReturn.</returns>
		[DllImport(DLL_NAME, EntryPoint = "SetLEDAlwaysLight")]
		public static extern APIReturn SetLEDAlwaysLight(int portfd, int devaddr, byte color, byte alwaysLight);

        /// <summary>
		/// Set the LED of the device, flash LED.
		/// </summary>
        /// <param name="portfd">the device port file description. Must not be <= 0</param>
		/// <param name="devaddr">device address(0-255, default 0).</param>
		/// <param name="color">color when LED always light(1: Red, 2: Green, 3: Blue, 4: Yellow, 5: Purple, 6: Cyan, 7: White).</param>
        /// <param name="flashTime">time unit of LED On and Off, time unit is 100ms(when equal to 1, it means turn On and Off LED 100ms).</param>
		/// <param name="flashNum">the number of LED flashing(0-255, when equal to 0 means turn off LED, when equal to 255 means infinite flashing).</param>
        /// <returns>reference to the @ref APIReturn.</returns>
		[DllImport(DLL_NAME, EntryPoint = "SetLEDFlashing")]
		public static extern APIReturn SetLEDFlashing(int portfd, int devaddr, byte color, byte flashTime, byte flashNum);

        #endregion

        #region RFID MF card
        
        /// <summary>
		/// Mifare A Get UID Of Card(4 or 7 byte). integration of RF on->request->anti-collision->select command.
		/// </summary>
        /// <param name="portfd">the device port file description. Must not be <= 0</param>
		/// <param name="devaddr">device address(0-255, default 0).</param>
		/// <param name="uid">buffer(at least 8 byte space) to store the uid of the card.</param>
        /// <param name="uidlen">in: buffer to store the size of the "uid" buffer.
        ///                      out:	size of the card uid </param>
		/// <param name="errcode">the error code(errcode[0]) of 1 byte when return value is @ref APICMDFailure.</param>
        /// <returns>reference to the @ref APIReturn.</returns>
		[DllImport(DLL_NAME, EntryPoint = "MFAGetCardUID")]
		public static extern APIReturn MFAGetCardUID(int portfd, int devaddr, byte [] uid, byte [] uidlen, byte [] errcode);
        
        /// <summary>
		/// Load key of card to device for auth.
		/// </summary>
        /// <param name="portfd">the device port file description. Must not be <= 0</param>
		/// <param name="devaddr">device address(0-255, default 0).</param>
		/// <param name="key">key of card(6 byte) which is hex data format like "00 01 02 03 04 05".</param>
		/// <param name="errcode">the error code(errcode[0]) of 1 byte when return value is @ref APICMDFailure.</param>
        /// <returns>reference to the @ref APIReturn.</returns>
		[DllImport(DLL_NAME, EntryPoint = "MFALoadKey")]
		public static extern APIReturn MFALoadKey(int portfd, int devaddr, byte [] key, byte [] errcode);

        /// <summary>
		/// Save key of card to EEPROM for auth.
		/// </summary>
        /// <param name="portfd">the device port file description. Must not be <= 0</param>
		/// <param name="devaddr">device address(0-255, default 0).</param>
        /// <param name="mode">key type for card(0: KeyA 1: KeyB).</param>
        /// <param name="keynum">key number(0-15).</param>
		/// <param name="key">key of card(6 byte) which is hex data format like "00 01 02 03 04 05".</param>
		/// <param name="errcode">the error code(errcode[0]) of 1 byte when return value is @ref APICMDFailure.</param>
        /// <returns>reference to the @ref APIReturn.</returns>
		[DllImport(DLL_NAME, EntryPoint = "MFASaveKeyToEE")]
		public static extern APIReturn MFASaveKeyToEE(int portfd, int devaddr, byte mode, byte keynum, byte [] key, byte [] errcode);

        /// <summary>
		/// Load key of card from EEPROM for auth.
		/// </summary>
        /// <param name="portfd">the device port file description. Must not be <= 0</param>
		/// <param name="devaddr">device address(0-255, default 0).</param>
        /// <param name="mode">key type for card(0: KeyA 1: KeyB).</param>
        /// <param name="keynum">key number(0-15).</param>
		/// <param name="errcode">the error code(errcode[0]) of 1 byte when return value is @ref APICMDFailure.</param>
        /// <returns>reference to the @ref APIReturn.</returns>
		[DllImport(DLL_NAME, EntryPoint = "MFALoadKeyFromEE")]
		public static extern APIReturn MFALoadKeyFromEE(int portfd, int devaddr, byte mode, byte keynum, byte [] errcode);

        /// <summary>
		/// Mifare A auth block of card(S50/S70), must request->anti-collision->select first.
		/// </summary>
        /// <param name="portfd">the device port file description. Must not be <= 0</param>
		/// <param name="devaddr">device address(0-255, default 0).</param>
        /// <param name="mode">the auth type(0: Key A, 1: Key B, default 0).</param>
        /// <param name="block">the auth block which is the index of card sector(S50: 0-63 S70: 0-255).</param>
		/// <param name="uid">uid uid of card(only support last 4 byte) which is hex data format like "00 01 02 03".</param>
        /// <param name="uidlen">the size of card uid(default 4).</param>
		/// <param name="errcode">the error code(errcode[0]) of 1 byte when return value is @ref APICMDFailure.</param>
        /// <returns>reference to the @ref APIReturn.</returns>
		[DllImport(DLL_NAME, EntryPoint = "MFAAuthKey")]
		public static extern APIReturn MFAAuthKey(int portfd, int devaddr, byte mode, byte block, byte [] uid, byte uidlen, byte [] errcode);
        
        /// <summary>
		/// Mifare A read block data of a sector of card(S50/S70), must auth card first.
		/// </summary>
        /// <param name="portfd">the device port file description. Must not be <= 0</param>
		/// <param name="devaddr">device address(0-255, default 0).</param>
        /// <param name="block">the block index of card(S50: 0-63 S70: 0-255).</param>
        /// <param name="blocknum">the block number of card(1-4).</param>
		/// <param name="data">buffer to store the read block data of an card which is (16 * blocknum) byte length, like
        ///			"FF FF FF FF FF FF FF FF FF FF FF FF FF FF FF FF".</param>
		/// <param name="errcode">the error code(errcode[0]) of 1 byte when return value is @ref APICMDFailure.</param>
        /// <returns>reference to the @ref APIReturn.</returns>
		[DllImport(DLL_NAME, EntryPoint = "MFAReadBlock")]
		public static extern APIReturn MFAReadBlock(int portfd, int devaddr, byte block, byte blocknum, byte [] data, byte [] errcode);

        /// <summary>
		/// Mifare A write block data of a sector of card(S50/S70), must auth card first.
		/// </summary>
        /// <param name="portfd">the device port file description. Must not be <= 0</param>
		/// <param name="devaddr">device address(0-255, default 0).</param>
        /// <param name="block">the block index of card(S50: 0-63 S70: 0-255).</param>
        /// <param name="blocknum">the block number of card(1-4).</param>
		/// <param name="data">buffer to store the write block sector of an card which is (16 * blocknum) byte length, like
        ///			"FF FF FF FF FF FF FF FF FF FF FF FF FF FF FF FF".</param>
		/// <param name="errcode">the error code(errcode[0]) of 1 byte when return value is @ref APICMDFailure.</param>
        /// <returns>reference to the @ref APIReturn.</returns>
		[DllImport(DLL_NAME, EntryPoint = "MFAWriteBlock")]
		public static extern APIReturn MFAWriteBlock(int portfd, int devaddr, byte block, byte blocknum, byte [] data, byte [] errcode);     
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
			APIFrameError = -7, ///< data not conform to protocol
			APIUnknownError = -8, ///< unknown error
			APINotSupportCMD = -9, ///<  not support command
			APICMDCancel = -10, ///< command cancel
			APICMDInProgress = -11, ///< command in progress
			
			//
			DLL_ERROR_LOADLIBRARY      = -127, ///< DLL Load Failure
			DLL_ERROR_INVOKE           = -255, /// Invoke dll error, maybe memory error
		}

		/// <summary>
		/// API command error code.
		/// </summary>
		public enum APIError
		{
			APIErrOK			= 0x00,	///< command execute ok
			APIErrNoCard		= 0x01,	///< no card
			APIErrAnti			= 0x02,	///< anti-collision error
			APIErrDBE			= 0x03,	///< data bit error
			APIErrData			= 0x04,	///< return data error
			APIErrAuth			= 0x05,	///< auth key error
			APIErrValue			= 0x0D,	///< value operation error
			APIErrCard			= 0x0E,	///< card operation error
			APIErrTimeOut		= 0x0F,	///< card operation overtime
			APIErrPara			= 0x10,	///< command parameter error
			APIErrOther			= 0x11,	///< other error
			APIErrCMDFilure		= 0x12,	///< instruction execution failure 

			//...


			APIErrUnknown		= 0xFF,	///< error unknown
		}
		#endregion
    }
}

