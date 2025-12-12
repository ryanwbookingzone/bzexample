using System;
using System.Text;
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;
using UnityEngine.SceneManagement;

using Scripts.Device;
using Utils.StringExtension;

public class RCR2700Demo : MonoBehaviour
{
    [SerializeField] private Dropdown deviceList;
    [SerializeField] private InputField baudrateInput;
    [SerializeField] private Button openClosePort;
    [SerializeField] private Button getVersion;
    [SerializeField] private Button getMFCardUid;
    [SerializeField] private Button getlibVersion;
    [SerializeField] private Button testMFACard;
    [SerializeField] private Button ledGradient;
    [SerializeField] private Button ledAlwaysLight;
    [SerializeField] private Button ledFlashing;
    [SerializeField] private Button clear;
    [SerializeField] private Button logEnable;
    [SerializeField] private Button exit;
    [SerializeField] private GameObject tip;

    [SerializeField] private LogManager logManager;

	RCR2700 rcr2700Reader;

    string devicePath = "";
    int baudrate = 9600;
    bool isLogEnable = false;
    string logDir = "/sdcard/RCR2700";
    string demoVersion = "Demo RCR2700 V1.0";

    void Awake()
    {
        try
        {
            rcr2700Reader = new RCR2700();

            deviceList.ClearOptions();
            deviceList.onValueChanged.AddListener(index => {
                devicePath = deviceList.options[index].text;
            });

            baudrateInput.onValueChanged.AddListener(value=> {
                baudrate = int.Parse(value);
            });

            openClosePort.onClick.AddListener(OpenClosePort);

            clear.onClick.AddListener(()=> {
                logManager.ClearMssage();
            });

            getlibVersion.onClick.AddListener(()=> {
                AddMessage("Lib version: " + RCR2700.GetLibVersion());
            });

            logEnable.onClick.AddListener(()=> {
                isLogEnable = !isLogEnable;
                logEnable.GetComponentInChildren<Text>().text = isLogEnable ? "Disable Log" : "Enable Log";
                if (isLogEnable) 
                {
                    RCR2700.EnableLog(logDir);
                    AddMessage("Log dir: " + logDir);
                }
                else 
                {
                    RCR2700.DisableLog();
                }
            });

            exit.onClick.AddListener(()=> {
                Application.Quit();
            });

            getVersion.onClick.AddListener(GetVersion);
            getMFCardUid.onClick.AddListener(GetMFCardUID);

            testMFACard.onClick.AddListener(TestMFCard);

            ledGradient.onClick.AddListener(SetLEDAutoGradient);
            ledAlwaysLight.onClick.AddListener(SetLEDAlwaysLight);
            ledFlashing.onClick.AddListener(SetLEDFlashing);

            getMFCardUid.interactable = false;
            getVersion.interactable = false;
            testMFACard.interactable = false;
            ledGradient.interactable = false;
            ledAlwaysLight.interactable = false;
            ledFlashing.interactable = false;

            tip.SetActive(false);

            AddMessage("Demo version: " + demoVersion);
            AddMessage("Lib version: " + RCR2700.GetLibVersion());

            SerialDeviceList(RCR2700.GetSerialPortList());

            //baudrateInput.text = String(baudrate);
        }
        catch (Exception e)
        {
            AddErrorMessage("Initialize error: " + e.Message);
        }
	}

    private void OpenClosePort()
    {
        openClosePort.interactable = false;
        try
        {
            if (!rcr2700Reader.IsOpen())
            {
                PortOpenChanged(rcr2700Reader.Open(devicePath, baudrate));

                if (rcr2700Reader.IsOpen())
                {
                    // check if device was rcr2700
                    String strVer = rcr2700Reader.GetDeviceVersion();
                    if (!strVer.StartsWith("RCR-2700"))
                    {
                        AddErrorMessage("Not the device " + strVer);
                        PortCloseChanged(rcr2700Reader.Close());
                    }
                    else 
                    {
                        AddMessage("Device version: " + strVer);
                        //rcr2700Reader.SetDeviceBuzzer(30); // set buzzer
                        rcr2700Reader.SetDeviceBuzzerEx(5, 10, 10, 1);
                        rcr2700Reader.SetLEDAlwaysLight(1, 1); // set color led
                    }
                }
            }
            else
            {
                rcr2700Reader.SetDeviceBuzzerEx(5, 10, 10, 2); // set buzzer
                rcr2700Reader.SetLEDAutoGradient(1); // set color led
                PortCloseChanged(rcr2700Reader.Close());
            }
        }
        catch(Exception e)
        {
            AddErrorMessage("Open or close serial port error: " + e.Message);
        }
    }

    private void PortOpenChanged(bool value)
    {
        logManager.AddMessage(
            value ? LogManager.MessageType.Message : LogManager.MessageType.Error, 
            value ? "Port open success" : "Port open failure");
        openClosePort.interactable = true;
        getVersion.interactable = value;
        getMFCardUid.interactable = value;
        testMFACard.interactable = value;
        ledGradient.interactable = value;
        ledAlwaysLight.interactable = value;
        ledFlashing.interactable = value;

        openClosePort.GetComponentInChildren<Text>().text = value ? "Close Port" : "Open Port";
        tip.GetComponentInChildren<Text>().text = value ? "Port open success" : "Port open failure";
        tip.SetActive(true);
        CancelInvoke();
        Invoke("DelayCloseTip", 3.0f);
    }

    private void PortCloseChanged(bool value)
    {
        logManager.AddMessage(
            value ? LogManager.MessageType.Message : LogManager.MessageType.Error, 
            value ? "Port close success" : "Port close failure");
        openClosePort.interactable = true;
        getVersion.interactable = false;
        getMFCardUid.interactable = false;
        testMFACard.interactable = false;
        ledGradient.interactable = false;
        ledAlwaysLight.interactable = false;
        ledFlashing.interactable = false;

        openClosePort.GetComponentInChildren<Text>().text = "Open Port";
        tip.GetComponentInChildren<Text>().text = value ? "Port close success" : "Port close failure";
        tip.SetActive(true);
        CancelInvoke();
        Invoke("DelayCloseTip", 3.0f);
    }

    void DelayCloseTip()
    {
        tip.SetActive(false);
    }

    public void GetMFCardUID()
    {   
        byte [] uid = new byte[10];
        byte [] uidlen = new byte[1];
        uidlen[0] = 10;

        MFAGetCardUID(uid, uidlen);
	}

    private void OnDestroy()
    {
        try
        {
            rcr2700Reader.Close();
        }
        catch (Exception e)
        {
            AddErrorMessage("Close serial port error: " + e.Message);
        }
    }

    public void Update() 
    {  
        //if(Input.GetKeyDown(KeyCode.Escape))  
        //    Application.Quit();  
    }

	public void SerialDeviceList(string msg) {
        string[] devices = msg.Split(new char[] { '|', ' ', '\r', '\n', '\t', '\0' });
        if (devices.Length == 0)
            devices = new string[] {"No serial Port"};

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

	public void GetVersion()
    {
        try
        {
            AddMessage("Device Version: " + rcr2700Reader.GetDeviceVersion());
        }
        catch (Exception e)
        {
            AddErrorMessage("Get Device Version error: " + e.Message);
        }
	}

    bool isLEDAutoGradient = false;
    byte bLEDColor = 1;

    public void SetLEDAutoGradient()
    {
        int ret = SetLEDAutoGradient((byte)(isLEDAutoGradient ? 1 : 0));
        if (ret == 0)
        {
            isLEDAutoGradient = !isLEDAutoGradient;
        }
	}
    
    public void SetLEDAlwaysLight()
    {
        byte color = bLEDColor;
        byte alwaysLight = 1;

        int ret = SetLEDAlwaysLight(color, alwaysLight);
        if (ret == 0)
        {
            if (bLEDColor == 7) 
            {
                bLEDColor = 1;
            } 
            else 
            {
                ++bLEDColor;
            }
        }
	}

    public void SetLEDFlashing()
    {
        byte color = bLEDColor;
        byte flashTime = 2;
        byte flashNum = 1;

        int ret = SetLEDFlashing(color, flashTime, flashNum);
        if (ret == 0)
        {
            if (bLEDColor == 7) 
            {
                bLEDColor = 1;
            } 
            else 
            {
                ++bLEDColor;
            }
        }
	}

    public void TestMFCard()
    {   
        int ret;
        byte [] uid = new byte[10];
        byte [] uidlen = new byte[1];
        uidlen[0] = 10;
        byte [] uidAuth = new byte[4];

        byte block = 4/*sector 1, first block*/, blocknum = 1/*(block <= 63 ? (4 - (block % 4)) : 1)*/, mode = 0;
	    byte [] key = new byte [6] {0xFF, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF};
	    byte [] data = new byte [64];

        // get mf uid
        ret = MFAGetCardUID(uid, uidlen);
        if (ret != 0)
        {
            return ;
        }

        SetDeviceBuzzerEx(5, 10, 10, 1);
	    SetLEDFlashing(3, 1, 2);

        // load key 
        ret = MFALoadKey(key);
        if (ret != 0) 
        {
            return ;
        }

        //the auth type(0: Key A, 1: Key B, default 0).
        // auth key
        if (uidlen[0] == 4)
        {
            ret = MFAAuthKey(mode, block, uid, uidlen[0]);
        } 
        else 
        {
            Array.Copy(uid, uidAuth, 4);
            ret = MFAAuthKey(mode, block, uidAuth, 4);
        }
        if (ret != 0)
        {
            return ;
        }

        AddMessage("MF A Card(S50/S70)");
        AddMessage("UID: " + StringUtils.BytesToHexStr(uid, 0, uidlen[0]));

        AddMessage("Auth mode: " + (mode == 0 ? "Key A" : "Key B") + " block: " + block);

        // read block
        ret = MFAReadBlock(block, blocknum, data);
        if (ret != 0) {
            return ;
        }

        //AddMessage("Read block: " + block + " num: " + blocknum + " data: " + StringUtils.BytesToHexStr(data, 0, blocknum * 16));

        // write block
        data[0] += 1;
        data[blocknum * 16 - 1] += 1;
        ret = MFAWriteBlock(block, blocknum, data);
        if (ret != 0) {
            return ;
        }

        //AddMessage("Write block: " + block + " num: " + blocknum + " data: " + StringUtils.BytesToHexStr(data, 0, blocknum * 16));

        // read block
        ret = MFAReadBlock(block, blocknum, data);
        if (ret != 0) {
            return ;
        }
        
        //AddMessage("Read block: " + block + " num: " + blocknum + " data: " + StringUtils.BytesToHexStr(data, 0, blocknum * 16));
	}

    private int MFAWriteBlock(byte block, byte blocknum, byte [] data)
    {
        int ret = -1;
        StringBuilder strInfo = new StringBuilder();

        try
        {
            ret = rcr2700Reader.MFAWriteBlock(block, blocknum, data);
            if (ret == 0) 
            {
                AddMessage("MFA Write Block block: " + block + " blocknum: " + blocknum + " data: " + 
                    StringUtils.BytesToHexStr(data, 0, blocknum * 16));
            }
            else 
            {
                AddErrorMessage("MFA Write Block block: " + block + " blocknum: " + blocknum + " data: " + 
                    StringUtils.BytesToHexStr(data, 0, blocknum * 16));
                strInfo.AppendFormat("Return: {0}", rcr2700Reader.ReturnResultString());
                if (ret == -1) // command execute failure
                {
                   strInfo.AppendFormat(" Error: {0}", rcr2700Reader.ErrorCodeString());  
                }

                AddErrorMessage(strInfo.ToString());
            }
        }
        catch (Exception e)
        {
            AddErrorMessage("MFA Write Block error: " + e.Message);
        }

        return ret;
    }

    private int MFAReadBlock(byte block, byte blocknum, byte [] data)
    {
        int ret = -1;
        StringBuilder strInfo = new StringBuilder();

        try
        {
            ret = rcr2700Reader.MFAReadBlock(block, blocknum, data);
            if (ret == 0) 
            {
                AddMessage("MFA Read Block block: " + block + " blocknum: " + blocknum + " data: " + 
                    StringUtils.BytesToHexStr(data, 0, blocknum * 16));
            }
            else 
            {
                AddErrorMessage("MFA Read Block block: " + block + " blocknum: " + blocknum + " data: " + 
                    StringUtils.BytesToHexStr(data, 0, blocknum * 16));
                strInfo.AppendFormat("Return: {0}", rcr2700Reader.ReturnResultString());
                if (ret == -1) // command execute failure
                {
                   strInfo.AppendFormat(" Error: {0}", rcr2700Reader.ErrorCodeString());  
                }

                AddErrorMessage(strInfo.ToString());
            }
        }
        catch (Exception e)
        {
            AddErrorMessage("MFA Read Block error: " + e.Message);
        }

        return ret;
    }

    private int MFAAuthKey(byte mode, byte block, byte [] uid, byte uidlen)
    {
        int ret = -1;
        StringBuilder strInfo = new StringBuilder();

        try
        {
            ret = rcr2700Reader.MFAAuthKey(mode, block, uid, uidlen);
            if (ret == 0) 
            {
                AddMessage("MFA Auth Key mode: " + mode + " block: " + block + " uid: " + 
                    StringUtils.BytesToHexStr(uid, 0, uidlen));
            }
            else 
            {
                AddErrorMessage("MFA Auth Key mode: " + mode + " block: " + block + " uid: " +
                    StringUtils.BytesToHexStr(uid, 0, uidlen));
                strInfo.AppendFormat("Return: {0}", rcr2700Reader.ReturnResultString());
                if (ret == -1) // command execute failure
                {
                   strInfo.AppendFormat(" Error: {0}", rcr2700Reader.ErrorCodeString());  
                }

                AddErrorMessage(strInfo.ToString());
            }
        }
        catch (Exception e)
        {
            AddErrorMessage("MFA Auth Key error: " + e.Message);
        }

        return ret;
    }

    private int MFALoadKey(byte [] key)
    {
        int ret = -1;
        StringBuilder strInfo = new StringBuilder();

        try
        {
            ret = rcr2700Reader.MFALoadKey(key);
            if (ret == 0) 
            {
                AddMessage("MFA Load Key: " + StringUtils.BytesToHexStr(key, 0, 6));
            }
            else 
            {
                AddErrorMessage("MFA Load Key: " + StringUtils.BytesToHexStr(key, 0, 6));
                strInfo.AppendFormat("Return: {0}", rcr2700Reader.ReturnResultString());
                if (ret == -1) // command execute failure
                {
                   strInfo.AppendFormat(" Error: {0}", rcr2700Reader.ErrorCodeString());  
                }

                AddErrorMessage(strInfo.ToString());
            }
        }
        catch (Exception e)
        {
            AddErrorMessage("MFA Load Key error: " + e.Message);
        }

        return ret;
    }

    private int MFAGetCardUID(byte [] uid, byte [] uidlen)
    {
        int ret = -1;
        StringBuilder strInfo = new StringBuilder();

        try
        {
            ret = rcr2700Reader.MFAGetCardUID(uid, uidlen);
            if (ret == 0) 
            {
                AddMessage("MFA Card UID: " + StringUtils.BytesToHexStr(uid, 0, uidlen[0]));
            }
            else 
            {
                AddErrorMessage("MFA Get Card UID");
                strInfo.AppendFormat("Return: {0}", rcr2700Reader.ReturnResultString());
                if (ret == -1) // command execute failure
                {
                   strInfo.AppendFormat(" Error: {0}", rcr2700Reader.ErrorCodeString());  
                }

                AddErrorMessage(strInfo.ToString());
            }
        }
        catch (Exception e)
        {
            AddErrorMessage("MFA Get Card UID error: " + e.Message);
        }

        return ret;
    }

    public int SetLEDFlashing(byte color, byte flashTime, byte flashNum)
    {
        StringBuilder strInfo = new StringBuilder();
        int ret = -1;

        try
        {
            ret = rcr2700Reader.SetLEDFlashing(color, flashTime, flashNum);
            strInfo.AppendFormat("Set LED Flashing color: {0}, flashTime: {1}, flashNum: {2}", color, flashTime, flashNum);
            strInfo.AppendFormat(" Return: {0}", rcr2700Reader.ReturnResultString());
            if (ret == 0) 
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
            AddErrorMessage("Set LED Flashing error: " + e.Message);
        }

        return ret;
	}

    private int SetLEDAutoGradient(byte enable)
    {
        StringBuilder strInfo = new StringBuilder();
        int ret = -1;
        try
        {
            ret = rcr2700Reader.SetLEDAutoGradient(enable);
            strInfo.AppendFormat("Set LED AutoGradient enable: {0}", enable);
            strInfo.AppendFormat(" Return: {0}", rcr2700Reader.ReturnResultString());
            if (ret == 0) 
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
            AddErrorMessage("Set LED AutoGradient: " + e.Message);
        }

        return ret;
    }

    public int SetLEDAlwaysLight(byte color, byte alwaysLight)
    {
        StringBuilder strInfo = new StringBuilder();
        int ret = -1;
        try
        {
            ret = rcr2700Reader.SetLEDAlwaysLight(color, alwaysLight);

            strInfo.AppendFormat("Set LED AlwaysLight color: {0}, alwaysLight: {1}", color, alwaysLight);
            strInfo.AppendFormat(" Return: {0}", rcr2700Reader.ReturnResultString());

            if (ret == 0) 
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
            AddErrorMessage("Set LED AlwaysLight error: " + e.Message);
        }

        return ret;
	}

    private int SetDeviceBuzzerEx(byte freq, byte onTime, byte offTime, byte number)
    {
        int ret = -1;
        StringBuilder strInfo = new StringBuilder();

        try
        {
            ret = rcr2700Reader.SetDeviceBuzzerEx(freq, onTime, offTime, number);
            strInfo.AppendFormat("Set Device BuzzerEx freq: {0}, onTime: {1}, offTime: {2}, number: {3}", 
                    freq, onTime, offTime, number);
            strInfo.AppendFormat(" Return: {0}", rcr2700Reader.ReturnResultString());
            if (ret == 0) 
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
            AddErrorMessage("Set Device BuzzerEx error: " + e.Message);
        }

        return ret;
    }
}
