#include <vector>
#include <iostream>
#include <algorithm>
using namespace std;
extern "C"{
void* oidnNewDevice(int);void oidnCommitDevice(void*);
void* oidnNewFilter(void*,const char*);
void oidnSetSharedFilterImage(void*,const char*,void*,int,size_t,size_t,size_t,size_t,size_t);
void oidnSetFilter1b(void*,const char*,bool);
void oidnCommitFilter(void*);void oidnExecuteFilter(void*);
}
int main(int argc,char** argv){
 int w=atoi(argv[1]),h=atoi(argv[2]),n=w*h*3;
 vector<unsigned char> raw(n);cin.read((char*)raw.data(),n);
 vector<float> src(n),dst(n);
 for(int i=0;i<n;i++)src[i]=raw[i]/255.f;
 auto d=oidnNewDevice(0);oidnCommitDevice(d);
 auto f=oidnNewFilter(d,"RT");
 oidnSetSharedFilterImage(f,"color",src.data(),3,w,h,0,0,0);
 oidnSetSharedFilterImage(f,"output",dst.data(),3,w,h,0,0,0);
 oidnSetFilter1b(f,"srgb",true);oidnCommitFilter(f);oidnExecuteFilter(f);
 for(int i=0;i<n;i++)raw[i]=clamp(dst[i]*255.f+.5f,0.f,255.f);
 cout.write((char*)raw.data(),n);
}
