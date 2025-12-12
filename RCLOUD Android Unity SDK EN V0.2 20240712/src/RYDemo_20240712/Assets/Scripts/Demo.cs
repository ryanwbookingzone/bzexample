using System;
using System.Text;
using UnityEngine;
using UnityEngine.UI;
using UnityEngine.SceneManagement;

public class Demo : MonoBehaviour
{
    [SerializeField] private Button rcr2700Demo;
    [SerializeField] private Button gpioDemo;
    [SerializeField] private Button adcTest;
    [SerializeField] private Button exit;

    void Awake()
    {
        rcr2700Demo.onClick.AddListener(JumpToRCR2700Demo);
        gpioDemo.onClick.AddListener(JumpToGPIODemo);
        adcTest.onClick.AddListener(JumpToADCTest);

        exit.onClick.AddListener(()=> {
            Application.Quit();
        }); 
	}

    private void JumpToRCR2700Demo()
    {
        SceneManager.LoadScene("RCR2700");
    }

    private void JumpToGPIODemo()
    {
       SceneManager.LoadScene("GPIO");
    }

    private void JumpToADCTest()
    {
       SceneManager.LoadScene("ADCTest");
    }

    private void OnDestroy()
    {
       
    }
}
