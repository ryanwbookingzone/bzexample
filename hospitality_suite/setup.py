from setuptools import setup, find_packages

with open("README.md", "r", encoding="utf-8") as f:
	long_description = f.read()

setup(
	name="hospitality_suite",
	version="1.0.0",
	description="Hospitality ONE ERP - Complete hospitality and entertainment management system",
	long_description=long_description,
	long_description_content_type="text/markdown",
	author="Hospitality ONE",
	author_email="dev@hospitalityone.com",
	packages=find_packages(),
	zip_safe=False,
	include_package_data=True,
	install_requires=[
		"elevenlabs>=0.2.0",
		"openai>=1.0.0",
		"anthropic>=0.7.0",
		"langchain>=0.1.0",
		"redis>=5.0.0",
		"requests>=2.31.0",
		"python-dateutil>=2.8.0",
	],
)

