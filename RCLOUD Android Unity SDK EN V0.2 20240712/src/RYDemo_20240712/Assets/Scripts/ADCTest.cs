using System;
using System.Text;
using System.Collections;
using System.Collections.Generic;
using System.Threading;
using UnityEngine;
using UnityEngine.UI;
using UnityEngine.SceneManagement;

using Scripts.Device;
using Utils.StringExtension;

public class ADCTest : MonoBehaviour
{
    [SerializeField] private Dropdown deviceList;
    [SerializeField] private Button adcRead;
    [SerializeField] private Button getlibVersion;
    [SerializeField] private Button clear;
    [SerializeField] private Button exit;
    [SerializeField] private LogManager logManager;

    [SerializeField] private Text adc0Value;
    [SerializeField] private Text adc1Value;
    [SerializeField] private Text adc2Value;
    [SerializeField] private Text adc3Value;
    [SerializeField] private Text adc4Value;
    [SerializeField] private Text adc5Value;
    [SerializeField] private Text adc6Value;
    [SerializeField] private Text adc7Value;

	private GPIO adcTest;
    private string devicePath = "";
    private string demoVersion = "Demo ADCTest V1.0";
    private float interval = 2.0f; // 定时任务执行的间隔时间

    private bool bUpdateUI = false;
    private Coroutine corUpdate;

    void Awake()
    {
        try
        {
            adcTest = new GPIO();

            deviceList.ClearOptions();
            deviceList.onValueChanged.AddListener(index => {
                devicePath = deviceList.options[index].text;
            });

            clear.onClick.AddListener(()=> {
                logManager.ClearMssage();
            });

            getlibVersion.onClick.AddListener(()=> {
                AddMessage("Lib version: " + GPIO.GetLibVersion());
            });

            exit.onClick.AddListener(()=> {
                Application.Quit();
            });
            
            adcRead.onClick.AddListener(ADCRead);

            //adcRead.interactable = false;

            AddMessage("Demo version: " + demoVersion);
            AddMessage("Lib version: " + GPIO.GetLibVersion());

            ADCDeviceList(GetADCDeviceList());
        }
        catch (Exception e)
        {
            AddErrorMessage("Initialize error: " + e.Message);
        }
	}

    private void Start()
    {
        UpdateAllADCValue();
        bUpdateUI = true;
        corUpdate = StartCoroutine(TimerCoroutine());
    }
    
    IEnumerator TimerCoroutine()
    {
        while (bUpdateUI)
        {
            yield return new WaitForSeconds(interval);
            //Debug.Log("Task");
            UpdateAllADCValue();
        }
    }
 
    private void OnDestroy()
    {
        bUpdateUI = false;
        StopCoroutine(corUpdate);
    }

    /// /sys/bus/iio/devices/iio:device0/in_voltage0_raw
    /// /sys/bus/iio/devices/iio:device0/in_voltage1_raw
    /// /sys/bus/iio/devices/iio:device0/in_voltage7_raw
    private string GetADCDeviceList()
    {
        StringBuilder strList = new StringBuilder();
        string strInfo = "/sys/bus/iio/devices/iio:device0/in_voltage";
        for (int i = 0; i < 8; ++i)
        {
            if (i == 7) 
            {
                strList.AppendFormat("{0}{1}_raw", strInfo, i);
            }
            else
            {
                strList.AppendFormat("{0}{1}_raw|", strInfo, i);
            }
        }

        return strList.ToString();
    }

	public void ADCDeviceList(string msg) {
        string[] devices = msg.Split(new char[] { '|', ' ', '\r', '\n', '\t', '\0' });
        if (devices.Length == 0)
            devices = new string[] {"No ADC Port"};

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
    
    private void UpdateAllADCValue()
    {
        int value = 0;

        for (int i = 0; i < 8; ++i)
        {
            value = ReadADCValue(deviceList.options[i].text);

            switch(i) {
                case 0: {
                    adc0Value.text = $"{value}";
                } break;
                case 1: {
                    adc1Value.text = $"{value}";
                } break;
                case 2: {
                    adc2Value.text = $"{value}";
                } break;
                case 3: {
                    adc3Value.text = $"{value}";
                } break;
                case 4: {
                    adc4Value.text = $"{value}";
                } break;
                case 5: {
                    adc5Value.text = $"{value}";
                } break;
                case 6: {
                    adc6Value.text = $"{value}";
                } break;
                case 7: {
                    adc7Value.text = $"{value}";
                } break;
                default: break;
            }
        }

    }

    private int ReadADCValue(String path) 
    {
        byte [] data = new byte [8];
        int [] datalen = new int [1];
        datalen[0] = 8;
        int ret = -1;
        try
        {
            ret = adcTest.Read(path, data, datalen);
            if (ret == 0)// success
            {
                ret = int.Parse(Encoding.Default.GetString(data, 0, datalen[0]));
            }
            else 
            {
                StringBuilder strInfo = new StringBuilder();
                strInfo.AppendFormat("ADC path: {0}", path);  
                strInfo.AppendFormat(" Return: {0}", adcTest.ReturnResultString());
                AddErrorMessage(strInfo.ToString());
            }
        }
        catch (Exception e)
        {
            AddErrorMessage("Read error: " + e.Message);
            ret = -1;
        }
        return ret;
    }

    public void ADCRead()
    {   
        byte [] data = new byte [8];
        int [] datalen = new int [1];
        datalen[0] = 8;
        int ret = ADCRead(devicePath, data, datalen);
	}

    private int ADCRead(String path, byte [] data, int [] datalen)
    {   
        StringBuilder strInfo = new StringBuilder();
        int ret = -1;
        try
        {
            ret = adcTest.Read(path, data, datalen);

            strInfo.AppendFormat("ADC path: {0}", path);    
            if (ret == 0)// success
            {
                int value = int.Parse(Encoding.Default.GetString(data, 0, datalen[0]));
                strInfo.AppendFormat(" data: {0} (Hex: {1})", value, StringUtils.BytesToHexStr(data, 0, datalen[0]));

                AddMessage(strInfo.ToString());
            }
            else 
            {
                strInfo.AppendFormat(" Return: {0}", adcTest.ReturnResultString());
                AddErrorMessage(strInfo.ToString());
            }
        }
        catch (Exception e)
        {
            AddErrorMessage("Read error: " + e.Message);
        }
        return ret;
	}
}
