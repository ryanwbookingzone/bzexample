using System;

namespace Utils.EnumHelper
{
    public struct EnumModel
    {
        private int _value;
        private string _name;
        private string _text;

        public EnumModel(Enum um)
        {
            this._value = (int)Convert.ChangeType(um, typeof(int));
            this._name = um.ToString();
            this._text = um.GetDescription();
        }
        public int value
        {
            get { return _value; }
            set { _value = value; }
        }

        public string name
        {
            get { return _name; }

            set { _name = value; }
        }

        public string text
        {
            get { return _text; }
            set { _text = value; }
        }
    }
}