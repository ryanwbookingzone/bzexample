using System;
using System.Text;
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;
using UnityEngine.SceneManagement;

using Scripts.Device;
using Utils.StringExtension;

public class GPIODemo : MonoBehaviour
{
    [SerializeField] private Dropdown deviceList;
    [SerializeField] private InputField delayTimeoutMs;
    [SerializeField] private Button gpioSetHigh;
    [SerializeField] private Button gpioSetLow;
    [SerializeField] private Button gpioRead;
    [SerializeField] private Button getlibVersion;
    [SerializeField] private Button clear;
    [SerializeField] private Button logEnable;
    [SerializeField] private Button exit;
    [SerializeField] private LogManager logManager;

	GPIO gpio;

    uint udelayTimeoutMs = 50;
    string devicePath = "";
    bool isLogEnable = false;
    string logDir = "/sdcard/GPIO";
    string demoVersion = "Demo GPIO V1.0";

    void Awake()
    {
        try
        {
            gpio = new GPIO();

            deviceList.ClearOptions();
            deviceList.onValueChanged.AddListener(index => {
                devicePath = deviceList.options[index].text;
            });

            delayTimeoutMs.onValueChanged.AddListener(value=> {
                udelayTimeoutMs = uint.Parse(value);
            });

            clear.onClick.AddListener(()=> {
                logManager.ClearMssage();
            });

            getlibVersion.onClick.AddListener(()=> {
                AddMessage("Lib version: " + GPIO.GetLibVersion());
            });

            logEnable.onClick.AddListener(()=> {
                isLogEnable = !isLogEnable;
                logEnable.GetComponentInChildren<Text>().text = isLogEnable ? "Disable Log" : "Enable Log";
                if (isLogEnable) 
                {
                    GPIO.EnableLog(logDir);
                    AddMessage("Log dir: " + logDir);
                }
                else 
                {
                    GPIO.DisableLog();
                }
            });

            exit.onClick.AddListener(()=> {
                Application.Quit();
            });
            
            gpioSetHigh.onClick.AddListener(GPIOSetHigh);
            gpioSetLow.onClick.AddListener(GPIOSetLow);
            gpioRead.onClick.AddListener(GPIORead);

            //gpioSetLow.interactable = false;
            //gpioSetHigh.interactable = false;
            //gpioRead.interactable = false;

            AddMessage("Demo version: " + demoVersion);
            AddMessage("Lib version: " + GPIO.GetLibVersion());

            GPIODeviceList(GPIO.GetPortList());
        }
        catch (Exception e)
        {
            AddErrorMessage("Initialize error: " + e.Message);
        }
	}

    private void OnDestroy()
    {
        
    }

	public void GPIODeviceList(string msg) {
        string[] devices = msg.Split(new char[] { '|', ' ', '\r', '\n', '\t', '\0' });
        if (devices.Length == 0)
            devices = new string[] {"No GPIO Port"};

        deviceList.AddOptions(new List<string>(devices));
        devicePath = deviceList.options[0].text;
	}
    
    private void AddErrorMessage(String strMsg)
    {
        logManager.AddMessage(LogManager.MessageType.Error, strMsg);
    }

    private void AddMessage(String strMsg)
    {
        logManager.AddMessage(LogManager.MessageType.Message, strMsg);
    }
     
    public void GPIOSetLow()
    {   
        //TODO: time out 

        // GPIO2_C5 /proc/rp_gpio/gpio2C5
        // GPIO2_C6 /proc/rp_gpio/gpio2C6
        GPIOSet(devicePath, false, udelayTimeoutMs);
	}

	public void GPIOSetHigh()
    {
        //TODO: time out
        GPIOSet(devicePath, true, udelayTimeoutMs);
	}

    private int GPIOSet(String path, bool bHigh, uint timeout)
    {
        StringBuilder strInfo = new StringBuilder();
        int ret = -1;
        try
        {
            ret = gpio.Set(path, bHigh ? 1 : 0, timeout);
            strInfo.AppendFormat("GPIOSet path: {0}, level: {1}, timeout: {2} ms", 
                path, bHigh ? "High" : "Low", timeout);
            strInfo.AppendFormat(" Return: {0}", gpio.ReturnResultString());
            if (ret == 0) // success
            {
                AddMessage(strInfo.ToString());
            }
            else 
            {
                AddErrorMessage(strInfo.ToString());
            }
        }
        catch (Exception e)
        {
            AddErrorMessage("GPIOSet error: " + e.Message);
        }
        return ret;
    }

    public void GPIORead()
    {   
        // GPIO0_C5_d /proc/rp_gpio/gpio0C5
        byte [] data = new byte [8];
        int [] datalen = new int [1];
        datalen[0] = 8;
        int ret = GPIORead(devicePath, data, datalen);
	}

    private int GPIORead(String path, byte [] data, int [] datalen)
    {   
        StringBuilder strInfo = new StringBuilder();
        int ret = -1;
        try
        {
            ret = gpio.Read(path, data, datalen);

            strInfo.AppendFormat("GPIORead path: {0}", path);    
            if (ret == 0)// success
            {
                if (data[0] == 0x30) // '0'
                {
                    strInfo.AppendFormat(" Low");
                }
                else if (data[0] == 0x31) // '1'
                {
                    strInfo.AppendFormat(" High");
                }

                strInfo.AppendFormat(" data: {0}", StringUtils.BytesToHexStr(data, 0, datalen[0]));

                AddMessage(strInfo.ToString());
            }
            else 
            {
                strInfo.AppendFormat(" Return: {0}", gpio.ReturnResultString());
                AddErrorMessage(strInfo.ToString());
            }
        }
        catch (Exception e)
        {
            AddErrorMessage("GPIORead error: " + e.Message);
        }
        return ret;
	}
}
